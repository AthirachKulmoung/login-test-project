# Enterprise Login System – QA Test Project

###  Overview
โปรเจกต์นี้ออกแบบเพื่อแสดงความเข้าใจในกระบวนการ QA 
ตั้งแต่ Requirement → Test Design → Automation → CI/CD

---

###  Components
| ส่วน | รายละเอียด |
|------|-------------|
| Test Plan | อธิบายขอบเขตการทดสอบ วัตถุประสงค์ และ risk |
| Test Cases | ครอบคลุมทั้ง functional และ security |
| Cypress Automation | ทดสอบการ login, validation, remember-me |
| GitHub Actions | pipeline ที่รันทดสอบอัตโนมัติทุกครั้งที่ push code |

---

###  Key Highlights
- ใช้ Cypress รัน E2E Test บน staging environment  
- Test Case ที่ครอบคลุมทั้ง functional และ security  
- CI/CD ผ่าน GitHub Actions  
- QA coverage + DevOps pipeline

---

###  Folder Structure
/cypress/e2e/login.cy.js
/.github/workflows/test.yml
TestPlan_Login.md
TestCases_Login.xlsx
README.md


---

###  Future Improvement
- เพิ่ม API Test 
- เพิ่ม Security fuzzing test 
- Integrate test result with Slack / email

---

###  Author
**Manow – QA Tester**  
> “I designed this to demonstrate real-world QA mindset — combining manual coverage, automation reliability, and CI/CD integration.”
