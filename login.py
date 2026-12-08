function createRow(name, email) 
  var sheet = SpreadsheetApp.openById("SHEET_ID").getSheetByName("data");

  // สร้าง id ใหม่จากเวลาปัจจุบัน (ไม่ซ้ำ)
  var id = new Date().getTime();

  sheet.appendRow([id, name, email]);
  return id;
}
