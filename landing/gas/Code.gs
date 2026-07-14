/**
 * 吉隆天曜 表單後端（Google Apps Script）
 *
 * 部署方式：
 * 1. 建立新 Spreadsheet，第一個工作表命名為 leads，
 *    第一列表頭：timestamp | name | phone | residence | budget | segment |
 *                utm_source | utm_medium | utm_campaign | utm_content |
 *                line_user_id | status | edit_log
 * 2. 擴充功能 → Apps Script，貼上本檔
 * 3. 填入下方 SPREADSHEET_ID
 * 4. 部署 → 新增部署 → Web 應用程式
 *    執行身分：我；存取權：任何人
 * 5. 將 Web App URL 填入 landing/index.html 的 FORM_ENDPOINT
 */

var SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID'; // TODO
var SHEET_NAME = 'leads';

/** 表單送出入口 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    // --- 驗證 ---
    var name = String(data.name || '').trim();
    var phone = String(data.phone || '').replace(/\D/g, '');
    if (!name || !/^09\d{8}$/.test(phone)) {
      return jsonOut({ status: 'error', message: 'invalid input' });
    }

    var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);

    // --- 防重複（電話為 key）---
    var phones = sheet.getRange(2, 3, Math.max(sheet.getLastRow() - 1, 1), 1).getValues();
    for (var i = 0; i < phones.length; i++) {
      if (String(phones[i][0]) === phone) {
        return jsonOut({ status: 'duplicate' });
      }
    }

    // --- 寫入 ---
    sheet.appendRow([
      new Date(),
      name,
      phone,
      String(data.residence || ''),
      String(data.budget || ''),
      String(data.segment || '換屋族'),
      String(data.utm_source || ''),
      String(data.utm_medium || ''),
      String(data.utm_campaign || ''),
      String(data.utm_content || ''),
      '',        // line_user_id：LIFF 綁定後回填
      '新名單',  // status
      ''         // edit_log
    ]);

    notifyNewLead(name, phone, data); // 選配：即時通知跑單

    return jsonOut({ status: 'ok' });
  } catch (err) {
    return jsonOut({ status: 'error', message: String(err) });
  }
}

/** 選配：新名單即時通知（LINE Messaging API push 給跑單群組） */
function notifyNewLead(name, phone, data) {
  // TODO: 需要即時電約時再啟用
  // var token = 'YOUR_CHANNEL_ACCESS_TOKEN';
  // var groupId = 'YOUR_GROUP_ID';
  // UrlFetchApp.fetch('https://api.line.me/v2/bot/message/push', {
  //   method: 'post',
  //   contentType: 'application/json',
  //   headers: { Authorization: 'Bearer ' + token },
  //   payload: JSON.stringify({
  //     to: groupId,
  //     messages: [{ type: 'text',
  //       text: '🔔 新名單\n' + name + ' / ' + phone +
  //             '\n客群: ' + (data.segment || '') +
  //             '\n來源: ' + (data.utm_source || 'direct') }]
  //   })
  // });
}

/** LIFF 綁定回填 line_user_id（由 LIFF 頁呼叫，帶 phone + userId） */
function doGet(e) {
  if (e.parameter.action === 'bind' && e.parameter.phone && e.parameter.userId) {
    var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    var phone = String(e.parameter.phone).replace(/\D/g, '');
    var rows = sheet.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][2]) === phone) {
        sheet.getRange(i + 1, 11).setValue(String(e.parameter.userId));
        return jsonOut({ status: 'ok' });
      }
    }
    return jsonOut({ status: 'not_found' });
  }
  return jsonOut({ status: 'alive' }); // 健康檢查
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
