# Test Plan – Enterprise Login System

## 1. Objective
ทดสอบระบบล็อกอินเพื่อยืนยันว่าผู้ใช้สามารถเข้าสู่ระบบได้อย่างถูกต้อง ปลอดภัย และรองรับกรณีการใช้งานผิดพลาดต่าง ๆ

## 2. Scope
ฟังก์ชันที่อยู่ในขอบเขตการทดสอบ
- หน้า Login (username / password / remember me)
- ระบบตรวจสอบสิทธิ์ผู้ใช้ (Authentication)
- ระบบจัดการ Session และ Timeout
- การเข้ารหัสข้อมูล (HTTPS, password hashing)
- การป้องกัน brute-force และ lock account
- ปุ่ม “Forgot Password” และลิงก์เปลี่ยนรหัสผ่าน

Out of Scope
- การสมัครสมาชิก
- ระบบ backend อื่น ๆ (เช่น user profile, payment)

## 3. Test Environment
- OS: Windows 11 / Ubuntu 22.04
- Browser: Chrome 120+
- Automation Tool: Cypress 13
- Pipeline: GitHub Actions (Ubuntu runner)
- URL ทดสอบ: https://staging.example.com/login

## 4. Test Types
- Functional Test  
- Security Test  
- UI/UX Validation  
- Session Management Test  
- Performance (basic responsiveness)

## 5. Risks & Mitigation
| Risk | Impact | Mitigation |
|------|---------|------------|
| Server latency | Medium | ใช้ staging server แยกจาก production |
| Credential leak | High | ใช้ dummy account ในการทดสอบ |
| Session not expired | High | เพิ่ม automated test ตรวจ timeout |

## 6. Deliverables
- Test Plan (this document)  
- Test Case Sheet  
- Cypress Automation Scripts  
- CI/CD Pipeline (GitHub Actions)
- Test Report Screenshot

