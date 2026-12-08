var SHEET_ID = "ใส่_SHEET_ID";
var SHEET_NAME = "data";

function doGet() {
  return HtmlService
    .createHtmlOutputFromFile("index")
    .setTitle("CRUD System");
}

function getRows() {
  var sheet = SpreadsheetApp
    .openById(SHEET_ID)
    .getSheetByName(SHEET_NAME);

  var data = sheet.getDataRange().getValues();
  data.shift();

  return data.map(function(row) {
    return {
      id: row[0],
      name: row[1],
      email: row[2],
      image: row[3]
    };
  });
}

function createRow(name, email, image) {
  var sheet = SpreadsheetApp
    .openById(SHEET_ID)
    .getSheetByName(SHEET_NAME);

  var id = new Date().getTime();

  sheet.appendRow([
    id,
    name,
    email,
    image
  ]);

  return true;
}

function updateRow(id, name, email, image) {
  var sheet = SpreadsheetApp
    .openById(SHEET_ID)
    .getSheetByName(SHEET_NAME);

  var data = sheet.getDataRange().getValues();

  for (var i = 1; i < data.length; i++) {

    if (String(data[i][0]) === String(id)) {

      sheet.getRange(i + 1, 2).setValue(name);
      sheet.getRange(i + 1, 3).setValue(email);
      sheet.getRange(i + 1, 4).setValue(image);

      return true;
    }
  }

  return false;
}

function deleteRow(id) {
  var sheet = SpreadsheetApp
    .openById(SHEET_ID)
    .getSheetByName(SHEET_NAME);

  var data = sheet.getDataRange().getValues();

  for (var i = 1; i < data.length; i++) {

    if (String(data[i][0]) === String(id)) {

      sheet.deleteRow(i + 1);

      return true;
    }
  }

  return false;
}