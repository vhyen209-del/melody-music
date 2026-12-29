document.getElementById('messageForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('formMessage').textContent =
    'Cảm ơn bạn đã chia sẻ! Đây là biểu mẫu minh họa.';
  this.reset();
});
