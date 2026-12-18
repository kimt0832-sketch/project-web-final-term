import PDFDocument from 'pdfkit';

// Hàm tạo file PDF vé điện tử dạng Buffer
const generateTicketPDF = (booking, userName) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A5', margin: 40 });
    const buffers = [];

    doc.on('data', (chunk) => buffers.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.on('error', (err) => reject(err));

    const movieTitle = booking.show?.movie?.title || 'QuickShow Movie';
    const showDate = booking.show?.showDate || '';
    const showTime = booking.show?.showTime || '';
    const seatList = (booking.seats || []).join(', ');

    doc.rect(0, 0, doc.page.width, 80).fill('#F84464');
    doc
      .fillColor('#FFFFFF')
      .fontSize(22)
      .text('QuickShow Cinema', 40, 24, { align: 'center' });
    doc
      .fontSize(10)
      .text('VE DIEN TU / E-TICKET', 40, 52, { align: 'center' });

    // Nội dung vé
    doc.fillColor('#111111').fontSize(12);
    let y = 110;

    const addRow = (label, value) => {
      doc.font('Helvetica-Bold').text(label, 40, y);
      doc.font('Helvetica').text(String(value), 160, y);
      y += 28;
    };

    addRow('Ma ve (ID):', `#${booking._id}`);
    addRow('Khach hang:', userName);
    addRow('Phim:', movieTitle);
    addRow('Ngay chieu:', showDate);
    addRow('Gio chieu:', showTime);
    addRow('Ghe da dat:', seatList);
    addRow('Tong tien:', `${Number(booking.totalAmount || 0).toLocaleString('vi-VN')} VND`);
    addRow('Trang thai:', 'DA XAC NHAN (CONFIRMED)');

    y += 10;
    doc
      .moveTo(40, y)
      .lineTo(doc.page.width - 40, y)
      .dash(5, { space: 4 })
      .strokeColor('#999999')
      .stroke();

    y += 20;
    doc
      .undash()
      .fillColor('#555555')
      .fontSize(9)
      .text(
        'Vui long xuat trinh ma ve nay tai quay soat ve truoc gio chieu 15 phut. Chuc ban xem phim vui ve!',
        40,
        y,
        { align: 'center', width: doc.page.width - 80 }
      );

    doc.end();
  });
};

export const sendBookingConfirmationEmail = async ({ to, userName, booking }) => {
  if (!process.env.BREVO_API_KEY || !process.env.EMAIL_USER) {
    console.log('Bỏ qua gửi email vì chưa cấu hình BREVO_API_KEY / EMAIL_USER trong .env');
    return;
  }

  const movieTitle = booking.show?.movie?.title || 'Phim QuickShow';
  const showDate = booking.show?.showDate || '';
  const showTime = booking.show?.showTime || '';
  const seatList = booking.seats.join(', ');

  // Tạo file PDF đính kèm
  const pdfBuffer = await generateTicketPDF(booking, userName);

  const payload = {
    sender: {
      name: 'QuickShow Cinema',
      email: process.env.EMAIL_USER, 
    },
    to: [{ email: to }],
    subject: `Xác nhận đặt vé thành công - ${movieTitle}`,
    htmlContent: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #121212; color: #ffffff; padding: 24px; border-radius: 12px;">
        <h2 style="color: #F84464; margin-top: 0;">QuickShow – VÉ ĐIỆN TỬ</h2>
        <p>Xin chào <strong>${userName}</strong>,</p>
        <p>Cảm ơn bạn đã đặt vé tại QuickShow. Vé điện tử PDF đã được <strong>đính kèm ngay trong email này</strong>.</p>
        <div style="background: #1f1f23; padding: 16px; border-radius: 8px; margin: 16px 0;">
          <p style="margin: 6px 0;"><strong>Mã vé:</strong> #${booking._id}</p>
          <p style="margin: 6px 0;"><strong>Phim:</strong> ${movieTitle}</p>
          <p style="margin: 6px 0;"><strong>Ngày chiếu:</strong> ${showDate}</p>
          <p style="margin: 6px 0;"><strong>Giờ chiếu:</strong> ${showTime}</p>
          <p style="margin: 6px 0;"><strong>Ghế đã chọn:</strong> <span style="color: #F84464; font-weight: bold;">${seatList}</span></p>
          <p style="margin: 6px 0;"><strong>Tổng thanh toán:</strong> ${booking.totalAmount.toLocaleString('vi-VN')} VNĐ</p>
        </div>
        <p style="font-size: 13px; color: #a1a1aa;">Vui lòng đưa mã vé này tại quầy soát vé trước giờ chiếu 15 phút. Chúc bạn xem phim vui vẻ!</p>
      </div>
    `,
    attachment: [
      {
        name: `Ve-QuickShow-${booking._id}.pdf`,
        content: pdfBuffer.toString('base64'),
      },
    ],
  };

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'api-key': process.env.BREVO_API_KEY,
        'content-type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error('❌ LỖI BREVO API:', errorData);
      return;
    }

    const data = await res.json();
    console.log('✅ Gửi email kèm vé PDF thành công qua Brevo! ID:', data.messageId);
  } catch (err) {
    console.error('❌ LỖI GỬI MAIL CHI TIẾT:', err);
  }
};
