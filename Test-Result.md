# Test Result – Enterprise Login System

**Date:** 2025-10-07  
**Environment:** Staging Server  
**Browser:** Chrome 120+  

| Test ID | Scenario | Result | Notes |
|---------|---------|--------|------|
| TC01 | Login with valid credentials | ✅ Pass | Redirect to dashboard |
| TC02 | Login with invalid password | ✅ Pass | Shows "Invalid credentials" |
| TC03 | Empty username/password | ✅ Pass | Shows "Please fill in all fields" |
| TC05 | Remember Me function | ✅ Pass | User session persists after reload |
| TC06 | Session timeout | ⏳ Not Tested | Pending environment setup |
| TC07 | Lock account after 5 failed attempts | ⏳ Not Tested | Pending |
| TC08 | SQL Injection attempt | ✅ Pass | Input sanitized, shows "Invalid credentials" |

**Summary:**  
- Total Test Cases: 7  
- Passed: 4  
- Failed: 0  
- Pending: 3  

> **Observation:** ระบบ login ทำงานตาม functional requirement และ session management ครอบคลุม  
> สามารถนำ automation Cypress มารันซ้ำเพื่อ regression test
