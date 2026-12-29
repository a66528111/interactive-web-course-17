// 綁定 Google 試算表使用。模擬資料，不放入真實個資。
// 先執行 setupDemo()，再執行 drawStudent() 至少三次。
// 預設不寄送任何提醒；checkDueTasks() 先產生預覽。
function setupDemo() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const names = ss.getSheetByName('模擬名單') || ss.insertSheet('模擬名單');
  if (names.getLastRow() === 0) {
    names.getRange('A1').setValue('代號');
    names.getRange(2, 1, 20, 1).setValues(Array.from({length:20}, (_,i)=>['S'+String(i+1).padStart(2,'0')]));
  }
  const draws=ss.getSheetByName('抽籤紀錄')||ss.insertSheet('抽籤紀錄');
  if(draws.getLastRow()===0) draws.appendRow(['抽中代號','執行時間']);
  const tasks=ss.getSheetByName('作業期限')||ss.insertSheet('作業期限');
  if(tasks.getLastRow()===0){
    tasks.appendRow(['作業名稱','截止日期','完成']);
    const due=new Date();due.setDate(due.getDate()+2);
    tasks.appendRow(['範例：網站驗收',due,false]);
  }
  SpreadsheetApp.flush();
}
function drawStudent(){
  const lock=LockService.getDocumentLock();lock.waitLock(5000);
  try {
    const ss=SpreadsheetApp.getActiveSpreadsheet();
    const names=ss.getSheetByName('模擬名單'), log=ss.getSheetByName('抽籤紀錄');
    if(!names||!log) throw new Error('請先執行 setupDemo');
    if(names.getLastRow()<2)throw new Error('沒有模擬代號');
    const codes=names.getRange(2,1,names.getLastRow()-1,1).getValues().flat().map(String).filter(x=>/^S\d{2}$/.test(x));
    if(!codes.length)throw new Error('模擬名單為空');
    const winner=codes[Math.floor(Math.random()*codes.length)];
    log.appendRow([winner,new Date()]);
    console.log('抽中：'+winner);
    return winner;
  } finally {lock.releaseLock()}
}
function checkDueTasks(){
  const ss=SpreadsheetApp.getActiveSpreadsheet(), tasks=ss.getSheetByName('作業期限');
  if(!tasks)throw new Error('請先執行 setupDemo');
  const today=new Date(); today.setHours(0,0,0,0);
  const list=tasks.getDataRange().getValues().slice(1).map(([title,date,done])=>{
    const d=new Date(date);d.setHours(0,0,0,0);
    return {title:String(title),date:d,days:Math.round((d-today)/86400000),done:done===true};
  }).filter(x=>x.title&&Number.isFinite(x.days)&&x.days>=0&&x.days<=3&&!x.done);
  const message=list.length?'三日內到期：\n'+list.map(x=>x.title+'｜'+Utilities.formatDate(x.date,ss.getSpreadsheetTimeZone(),'yyyy-MM-dd')+'（'+x.days+' 天後）').join('\n'):'三日內沒有未完成的事項';
  console.log(message);
  return message;
}
// 只有使用者確認後才手動執行以下兩個函式。僅寄給本人；不對外寄信。
function sendReminderToSelf(){
  const self=Session.getEffectiveUser().getEmail();
  if(!self)throw new Error('無法確認本人電子郵件，未寄送');
  const message=checkDueTasks();
  if(!message.startsWith('三日內到期'))return;
  const props=PropertiesService.getScriptProperties(), key='sent-'+Utilities.formatDate(new Date(),SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone(),'yyyy-MM-dd');
  if(props.getProperty(key))return;
  MailApp.sendEmail(self,'作業期限提醒（課堂示範）',message);
  props.setProperty(key,'1');
}
function installDailyReminder(){
  const handler='sendReminderToSelf';
  if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()===handler))ScriptApp.newTrigger(handler).timeBased().everyDays(1).atHour(8).create();
}
// 產生示範證書（自己 Drive），不分享、不冒充校方核發。
function makeDemoCertificate(){
  const doc=DocumentApp.create('S01 互動式網頁設計 學習證書（示範）');
  const body=doc.getBody();
  body.appendParagraph('學習成果證書').setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph('S01｜互動式網頁設計課堂成果示範');
  body.appendParagraph('此為程式生成的練習文件，非校方認證。');
  body.appendParagraph(Utilities.formatDate(new Date(),Session.getScriptTimeZone(),'yyyy-MM-dd'));
  doc.saveAndClose();
  console.log(doc.getUrl());
  return doc.getUrl();
}
