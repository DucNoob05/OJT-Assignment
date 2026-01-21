import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import * as bootstrap from 'bootstrap';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dữ liệu Bác sĩ theo Khoa (Data)
  const doctorsByDepartment = {
    cardiology: [
      { id: 'c1', name: 'Dr. Sarah Johnson' },
      { id: 'c2', name: 'Dr. Michael Chen' },
      { id: 'c3', name: 'Dr. David Rodriguez' }
    ],
    neurology: [
      { id: 'n1', name: 'Dr. Emily Parker' },
      { id: 'n2', name: 'Dr. James Wilson' }
    ],
    orthopedics: [
      { id: 'o1', name: 'Dr. Robert Smith' },
      { id: 'o2', name: 'Dr. Lisa Thompson' },
      { id: 'o3', name: 'Dr. Thomas Brown' }
    ],
    pediatrics: [
      { id: 'p1', name: 'Dr. Maria Garcia' },
      { id: 'p2', name: 'Dr. John Miller' }
    ],
    dermatology: [
      { id: 'd1', name: 'Dr. Amanda Lewis' },
      { id: 'd2', name: 'Dr. Daniel White' }
    ]
  };

  // 2. Dữ liệu Giờ khám (Data)
  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'
  ];

  // 3. Lấy các phần tử từ HTML
  const departmentSelect = document.getElementById('department');
  const doctorSelect = document.getElementById('doctor');
  const timeSelect = document.getElementById('appointmentTime');
  const form = document.getElementById('appointmentForm');

  // 4. Hàm khởi tạo: Đổ dữ liệu vào ô chọn Giờ (Time Slots)
  // Xóa các option cũ (trừ option đầu tiên)
  while (timeSelect.options.length > 1) {
    timeSelect.remove(1);
  }
  // Thêm giờ từ mảng timeSlots
  timeSlots.forEach(time => {
    const option = document.createElement('option');
    option.value = time;
    option.textContent = time;
    timeSelect.appendChild(option);
  });

  // 5. Sự kiện: Khi chọn Khoa -> Cập nhật danh sách Bác sĩ
  departmentSelect.addEventListener('change', function() {
    const selectedDept = this.value.toLowerCase(); // Chuyển về chữ thường để khớp với key trong object
    
    // Reset ô chọn bác sĩ
    doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
    doctorSelect.disabled = true;

    // Kiểm tra nếu có dữ liệu tương ứng
    if (selectedDept && doctorsByDepartment[selectedDept]) {
      const doctors = doctorsByDepartment[selectedDept];
      
      doctors.forEach(doc => {
        const option = document.createElement('option');
        option.value = doc.name; // Lấy tên làm giá trị gửi đi
        option.textContent = doc.name;
        doctorSelect.appendChild(option);
      });

      // Mở khóa ô chọn bác sĩ
      doctorSelect.disabled = false;
    }
  });

  // 6. Sự kiện: Gửi Form (Submit)
  form.addEventListener('submit', function(event) {
    event.preventDefault(); // Ngăn trang web reload
    
    if (form.checkValidity()) {
      // Ở đây bạn có thể thêm code gửi dữ liệu đi (API/Backend)
      alert('Appointment booked successfully for ' + document.getElementById('firstName').value);
      
      // Reset form sau khi thành công
      form.reset();
      doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
      doctorSelect.disabled = true;
    }
    
    form.classList.add('was-validated'); // Thêm class của Bootstrap để hiện màu xanh/đỏ
  });
});