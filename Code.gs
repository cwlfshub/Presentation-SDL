/** Present Like a Pro - Google Apps Script backend
 * 1. Create a Google Sheet.
 * 2. Extensions > Apps Script. Paste this file into Code.gs.
 * 3. Replace SPREADSHEET_ID below with the ID between /d/ and /edit in the Sheet URL.
 * 4. Run setup() once and approve permissions.
 * 5. Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 * 6. Copy the /exec URL into GAS_URL in app.js.
 */
const SPREADSHEET_ID = 'PASTE_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'SDL Submissions';
const HEADERS = ['Timestamp','Session ID','Name','Class','Mission','Event','XP','Topic','Opening','Delivery Upgrade','Video Link','Hook','Idea 1','Evidence 1','Idea 2','Evidence 2','Source','Finish','Full Script','Slide Plan','Slides Link','User Agent'];
function setup(){const sh=getSheet_();if(sh.getLastRow()===0){sh.appendRow(HEADERS);sh.setFrozenRows(1);sh.getRange(1,1,1,HEADERS.length).setFontWeight('bold').setBackground('#6d3df5').setFontColor('#ffffff');sh.autoResizeColumns(1,HEADERS.length);}}
function doGet(){return ContentService.createTextOutput(JSON.stringify({ok:true,service:'Present Like a Pro SDL'})).setMimeType(ContentService.MimeType.JSON);}
function doPost(e){try{const d=JSON.parse(e.postData.contents||'{}');validate_(d);const sh=getSheet_();if(sh.getLastRow()===0)setup();sh.appendRow([new Date(),clean_(d.sessionId,100),clean_(d.name,80),clean_(d.className,40),Number(d.mission)||0,clean_(d.event,20),Number(d.xp)||0,clean_(d.topic,500),clean_(d.opening,3000),clean_(d.deliveryUpgrade,1000),safeUrl_(d.videoLink),clean_(d.hook,3000),clean_(d.idea1,5000),clean_(d.evidence1,5000),clean_(d.idea2,5000),clean_(d.evidence2,5000),clean_(d.source,1500),clean_(d.finish,3000),clean_(d.script,20000),clean_(d.slidePlan,6000),safeUrl_(d.slidesLink),clean_(d.userAgent,500)]);return json_({ok:true});}catch(err){console.error(err);return json_({ok:false,error:String(err.message||err)});}}
function getSheet_(){const ss=SpreadsheetApp.openById(SPREADSHEET_ID);return ss.getSheetByName(SHEET_NAME)||ss.insertSheet(SHEET_NAME);}
function validate_(d){if(!d.name||!d.className)throw new Error('Name and class are required.');if(String(d.name).length>80||String(d.className).length>40)throw new Error('Student details are too long.');}
function clean_(v,max){let s=String(v==null?'':v).slice(0,max);if(/^[=+\-@]/.test(s))s="'"+s;return s;}
function safeUrl_(v){const s=clean_(v,2000);return /^https?:\/\//i.test(s)?s:'';}
function json_(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}