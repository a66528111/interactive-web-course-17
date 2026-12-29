/** @OnlyCurrentDoc */
// 實測版：僅操作綁定試算表，不寄信、不安裝觸發器。
function setupDemo() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Asia/Taipei');
  const names = ss.getSheetByName('模擬名單') || ss.insertSheet('模擬名單');
  if (!names.getLastRow()) {
    names.getRange('A1').setValue('模擬代號');
    names.getRange(2, 1, 20, 1).setValues(Array.from({length:20}, (_,i)=>['S'+String(i+1).padStart(2,'0')]));
    names.getRange('A1').setBackground('#19665f').setFontColor('#ffffff').setFontWeight('bold');
    names.setFrozenRows(1);
  }
  const draws=ss.getSheetByName('抽籤紀錄')||ss.insertSheet('抽籤紀錄');
  if(!draws.getLastRow()){
    draws.appendRow(['次數','抽中代號','台灣時間']);
    draws.getRange('A1:C1').setBackground('#19665f').setFontColor('#ffffff').setFontWeight('bold');
    draws.setFrozenRows(1);draws.setColumnWidths(1,2,120);draws.setColumnWidth(3,200);
  }
  const tasks=ss.getSheetByName('作業期限')||ss.insertSheet('作業期限');
  if(!tasks.getLastRow()){
    tasks.appendRow(['作業名稱','截止日期','完成']);
    const due=new Date();due.setDate(due.getDate()+2);
    const later=new Date();later.setDate(later.getDate()+7);
    tasks.getRange(2,1,2,3).setValues([['範例：網站驗收',due,false],['範例：備份原始碼',later,false]]);
    tasks.getRange('B2:B3').setNumberFormat('yyyy-mm-dd');tasks.getRange('C2:C3').insertCheckboxes();
    tasks.getRange('A1:C1').setBackground('#19665f').setFontColor('#ffffff').setFontWeight('bold');
    tasks.setColumnWidth(1,220);tasks.setColumnWidth(2,130);tasks.setFrozenRows(1);
  }
  const preview=ss.getSheetByName('提醒預覽')||ss.insertSheet('提醒預覽');
  if(!preview.getLastRow()){
    preview.appendRow(['執行時間','提醒內容（未寄送）']);
    preview.getRange('A1:B1').setBackground('#19665f').setFontColor('#ffffff').setFontWeight('bold');
    preview.setColumnWidth(1,190);preview.setColumnWidth(2,500);preview.setFrozenRows(1);
  }
  SpreadsheetApp.flush();console.log('初始化完成：S01–S20，共四張工作表。');
}
function drawStudent(){
  const lock=LockService.getDocumentLock();lock.waitLock(5000);
  try {
    const ss=SpreadsheetApp.getActiveSpreadsheet();const names=ss.getSheetByName('模擬名單'),log=ss.getSheetByName('抽籤紀錄');
    if(!names||!log||names.getLastRow()<2)throw new Error('請先執行 setupDemo');
    const codes=names.getRange(2,1,names.getLastRow()-1,1).getValues().flat().map(String).filter(x=>/^S\d{2}$/.test(x));
    if(!codes.length)throw new Error('模擬名單為空');
    const winner=codes[Math.floor(Math.random()*codes.length)];
    log.appendRow([log.getLastRow(),winner,new Date()]);log.getRange(log.getLastRow(),3).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    SpreadsheetApp.flush();console.log('抽中：'+winner);return winner;
  } finally {lock.releaseLock()}
}
function checkDueTasks(){
 const ss=SpreadsheetApp.getActiveSpreadsheet(),tasks=ss.getSheetByName('作業期限'),preview=ss.getSheetByName('提醒預覽');
 if(!tasks||!preview)throw new Error('請先執行 setupDemo');
 const today=new Date();today.setHours(0,0,0,0);
 const list=tasks.getDataRange().getValues().slice(1).map(([title,date,done])=>{const d=new Date(date);d.setHours(0,0,0,0);return {title:String(title),date:d,days:Math.round((d-today)/86400000),done:done===true}}).filter(x=>x.title&&Number.isFinite(x.days)&&x.days>=0&&x.days<=3&&!x.done);
 const text=list.length?'三日內到期：\n'+list.map(x=>x.title+'｜'+Utilities.formatDate(x.date,'Asia/Taipei','yyyy-MM-dd')+'（'+x.days+' 天後）').join('\n'):'三日內沒有未完成事項';
 preview.appendRow([new Date(),text]);const row=preview.getLastRow();preview.getRange(row,1).setNumberFormat('yyyy-mm-dd hh:mm:ss');preview.getRange(row,2).setWrap(true);
 SpreadsheetApp.flush();console.log(text+'；僅預覽，未寄送。');return text;
}
