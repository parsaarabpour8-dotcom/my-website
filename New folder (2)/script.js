
const form = document.getElementById('bookingForm');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const car = document.getElementById('car').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !phone || !car || !service) {
    alert('لطفاً فیلدهای ضروری را تکمیل کنید.');
    return;
  }

  const text =
    'سلام، درخواست جدید از سایت چین گیربکس دارم.\n\n' +
    'نام: ' + name + '\n' +
    'شماره تماس: ' + phone + '\n' +
    'خودرو: ' + car + '\n' +
    'خدمات: ' + service + '\n' +
    'توضیحات: ' + message;

  const whatsappURL =
    'https://wa.me/989387393811?text=' +
    encodeURIComponent(text);

  window.open(whatsappURL, '_blank', 'noopener');
});
