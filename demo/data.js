// All data below is fictional sample data for demonstration only.
const COMPANY = "Ridgeline Builders";
const EMP = [
 ["e1","Daniel Ortega","Project Engineer","Pre-Construction","Hourly","2024-03-11"],
 ["e2","Marcus Bell","Superintendent","Field Operations","Salaried","2019-06-03"],
 ["e3","Alicia Moreno","Project Manager","Project Management","Salaried","2020-01-13"],
 ["e4","Trent Wallace","Carpenter Foreman","Field Operations","Hourly","2021-04-19"],
 ["e5","Renee Kowalski","Office Manager","Accounting","Salaried","2018-09-24"],
 ["e6","Hector Villanueva","Laborer","Field Operations","Hourly","2023-02-06"],
 ["e7","Brooke Lindqvist","Estimator","Pre-Construction","Salaried","2022-08-15"],
 ["e8","Samir Haddad","Assistant Superintendent","Field Operations","Hourly","2022-11-07"],
 ["e9","Kayla Brandt","Accounts Payable Specialist","Accounting","Hourly","2023-05-22"],
 ["e10","Luis Cardenas","Carpenter","Field Operations","Hourly","2021-10-04"],
 ["e11","Grant Whitfield","Senior Project Manager","Project Management","Salaried","2017-03-27"],
 ["e12","Tasha Greenwood","Project Coordinator","Project Management","Hourly","2024-07-08"],
 ["e13","Owen McAllister","Equipment Operator","Field Operations","Hourly","2020-05-18"],
 ["e14","Priya Raman","Assistant Project Manager","Project Management","Salaried","2023-09-11"],
 ["e15","Cody Ferris","Laborer","Field Operations","Hourly","2025-01-27"],
 ["e16","Nadia Petrova","Controller","Accounting","Salaried","2019-02-11"],
 ["e17","Jamal Fletcher","Carpenter","Field Operations","Hourly","2022-03-14"],
 ["e18","Megan Duarte","Safety Coordinator","Field Operations","Hourly","2024-10-21"],
 ["e19","Wesley Tran","Superintendent","Field Operations","Salaried","2018-12-03"],
 ["e20","Elena Rojas","Payroll Clerk","Accounting","Hourly","2025-06-16"],
 ["e21","Ben Okafor","Laborer","Field Operations","Hourly","2026-11-16"],
 ["e22","Jordan Pierce","Project Engineer","Pre-Construction","Hourly","2026-11-23"]
].map(([id,name,title,dept,type,start],i)=>({id,name,title,dept,type,start,
  email:name.toLowerCase().replace(/[^a-z ]/g,"").replace(" ",".")+"@ridgeline-sample.com",
  phone:"(512) 555-0"+(110+i*7), status:i>=20?"Onboarding":"Active",
  pto:{total:[80,120,120,80,120,40,80,80,40,80,160,40,120,80,40,120,80,40,120,40,0,0][i],used:[24,40,32,16,56,8,24,16,0,32,72,8,40,24,0,48,16,0,64,0,0,0][i]}}));
const byId = id => EMP.find(e=>e.id===id);
const JOBS = [
 {name:"Lakeway Retail Build",no:"26-114"},
 {name:"Bee Cave Office Shell",no:"26-102"},
 {name:"Round Rock Fire Station 4",no:"25-087"},
 {name:"Pflugerville Warehouse TI",no:"26-121"},
 {name:"Georgetown Library Renovation",no:"25-093"}
];
const PTO_REQ = [
 {id:"p1",emp:"e4",start:"2026-12-21",end:"2026-12-24",type:"Paid PTO",reason:"Family trip for the holidays",status:"pending",sub:"2026-11-23"},
 {id:"p2",emp:"e10",start:"2026-12-04",end:"2026-12-04",type:"Paid PTO",reason:"Truck inspection and registration",status:"pending",sub:"2026-11-23"},
 {id:"p3",emp:"e12",start:"2026-12-28",end:"2026-12-31",type:"Paid PTO",reason:"Out of town",status:"pending",sub:"2026-11-22"},
 {id:"p4",emp:"e9",start:"2026-12-11",end:"2026-12-11",type:"Unpaid",reason:"Moving day",status:"pending",sub:"2026-11-21"},
 {id:"p5",emp:"e1",start:"2026-11-27",end:"2026-11-27",type:"Paid PTO",reason:"Day after Thanksgiving",status:"approved",sub:"2026-11-12"},
 {id:"p6",emp:"e17",start:"2026-11-30",end:"2026-12-01",type:"Paid PTO",reason:"Hunting trip",status:"approved",sub:"2026-11-10"},
 {id:"p7",emp:"e6",start:"2026-11-18",end:"2026-11-18",type:"Jury Duty",reason:"Travis County summons",status:"approved",sub:"2026-11-04"},
 {id:"p8",emp:"e15",start:"2026-11-20",end:"2026-11-20",type:"Paid PTO",reason:"Personal day",status:"rejected",sub:"2026-11-17",note:"Concrete pour scheduled, please pick another day"}
];
const SICK = [
 {emp:"e13",date:"2026-11-19",note:"Called in before shift",rem:3},
 {emp:"e14",date:"2026-11-13",note:"",rem:4},
 {emp:"e6",date:"2026-11-06",note:"Called superintendent at 6:10 AM",rem:2}
];
// Daily entries: [day, date, jobIdx, costCode, in, lunchOut, lunchIn, out, pto, unused]
function week(rows){return rows.map(r=>({day:r[0],date:r[1],job:r[2]==null?null:JOBS[r[2]],cc:r[3],in:r[4],lo:r[5],li:r[6],out:r[7],pto:r[8]||0,site:r[9]}))}
function hrs(e){if(!e.in)return 0;const t=s=>{const[h,m]=s.split(":").map(Number);return h+m/60};return Math.max(0,(t(e.out)-t(e.in))-(e.lo?(t(e.li)-t(e.lo)):0))}
const TS = [
 {id:"t1",emp:"e4",we:"2026-11-20",status:"pending",sup:"e2",sig:"Trent Wallace",entries:week([
  ["Mon","11/16",0,"03-300","06:30","11:30","12:00","16:00",0,true],["Tue","11/17",0,"03-300","06:30","11:30","12:00","16:30",0,true],
  ["Wed","11/18",0,"06-100","06:30","11:30","12:00","16:00",0,true],["Thu","11/19",0,"06-100","06:30","11:30","12:00","17:00",0,true],
  ["Fri","11/20",0,"06-100","06:30","11:30","12:00","15:30",0,true]])},
 {id:"t2",emp:"e10",we:"2026-11-20",status:"pending",sup:"e2",sig:"Luis Cardenas",entries:week([
  ["Mon","11/16",0,"06-100","07:00","12:00","12:30","15:30",0,true],["Tue","11/17",0,"06-100","07:00","12:00","12:30","15:30",0,true],
  ["Wed","11/18",3,"06-200","07:00","12:00","12:30","15:30",0,false],["Thu","11/19",3,"06-200","07:00","12:00","12:30","15:30",0,true],
  ["Fri","11/20",0,"06-100","07:00","12:00","12:30","15:30",0,true]])},
 {id:"t3",emp:"e6",we:"2026-11-20",status:"pending",sup:"e19",sig:"Hector Villanueva",entries:week([
  ["Mon","11/16",2,"02-200","06:00","11:00","11:30","15:00",0,true],["Tue","11/17",2,"02-200","06:00","11:00","11:30","15:00",0,true],
  ["Wed","11/18",null,"","","","","",8,null],["Thu","11/19",2,"02-200","06:00","11:00","11:30","16:00",0,true],
  ["Fri","11/20",2,"02-200","06:00","11:00","11:30","14:30",0,true]])},
 {id:"t4",emp:"e17",we:"2026-11-20",status:"approved",sup:"e19",sig:"Jamal Fletcher",appr:"Marcus Bell",entries:week([
  ["Mon","11/16",2,"06-100","06:30","11:30","12:00","15:00",0,true],["Tue","11/17",2,"06-100","06:30","11:30","12:00","15:00",0,true],
  ["Wed","11/18",2,"06-100","06:30","11:30","12:00","15:00",0,true],["Thu","11/19",2,"06-100","06:30","11:30","12:00","15:00",0,true],
  ["Fri","11/20",2,"06-100","06:30","11:30","12:00","15:00",0,true]])},
 {id:"t5",emp:"e13",we:"2026-11-20",status:"approved",sup:"e2",sig:"Owen McAllister",appr:"Marcus Bell",entries:week([
  ["Mon","11/16",1,"31-200","07:00","12:00","12:30","16:30",0,true],["Tue","11/17",1,"31-200","07:00","12:00","12:30","16:30",0,true],
  ["Wed","11/18",1,"31-200","07:00","12:00","12:30","16:30",0,true],["Thu","11/19",null,"","","","","",8,null],
  ["Fri","11/20",1,"31-200","07:00","12:00","12:30","16:30",0,true]])},
 {id:"t6",emp:"e15",we:"2026-11-20",status:"revision",sup:"e19",sig:"Cody Ferris",note:"Missing cost code on Thursday",entries:week([
  ["Mon","11/16",4,"02-100","07:00","12:00","12:30","15:30",0,true],["Tue","11/17",4,"02-100","07:00","12:00","12:30","15:30",0,true],
  ["Wed","11/18",4,"02-100","07:00","12:00","12:30","15:30",0,true],["Thu","11/19",4,"","07:00","12:00","12:30","15:30",0,true],
  ["Fri","11/20",4,"02-100","07:00","12:00","12:30","15:30",0,true]])}
];
const MY_TS = week([
 ["Mon","11/23",0,"01-310","07:00","12:00","12:30","16:00",0,true],["Tue","11/24",1,"01-310","07:00","12:00","12:30","16:00",0,true],
 ["Wed","11/25",null,"","","","","",0,null],["Thu","11/26",null,"","","","","",0,null],["Fri","11/27",null,"","","","","",8,null]]);
const MY_TS_HIST = [{we:"2026-11-20",h:40,status:"approved"},{we:"2026-11-13",h:42.5,status:"approved"},{we:"2026-11-06",h:40,status:"approved"},{we:"2026-10-30",h:38,status:"approved"}];
const MILES = [
 {id:"m1",emp:"e1",date:"2026-11-23",from:"Office",to:"Lakeway Retail Build",proj:JOBS[0],mi:18.4,status:"pending"},
 {id:"m2",emp:"e1",date:"2026-11-20",from:"Office",to:"Pflugerville Warehouse TI",proj:JOBS[3],mi:22.1,status:"approved"},
 {id:"m3",emp:"e7",date:"2026-11-19",from:"Office",to:"Bee Cave Office Shell",proj:JOBS[1],mi:14.7,status:"approved"},
 {id:"m4",emp:"e7",date:"2026-11-18",from:"Bee Cave Office Shell",to:"Supplier yard, Cedar Park",proj:JOBS[1],mi:26.3,status:"approved"},
 {id:"m5",emp:"e9",date:"2026-11-17",from:"Office",to:"Bank and post office",proj:{name:"Office",no:"00-000"},mi:6.2,status:"approved"},
 {id:"m6",emp:"e1",date:"2026-11-16",from:"Office",to:"Georgetown Library Renovation",proj:JOBS[4],mi:31.8,status:"approved"}
];
const DOCS = [
 {id:"d1",name:"Employee Handbook 2026",cat:"Policy",sig:true,assigned:22,signed:20,added:"2026-01-05"},
 {id:"d2",name:"Safety Program Acknowledgment",cat:"Safety",sig:true,assigned:22,signed:21,added:"2026-01-05"},
 {id:"d3",name:"Vehicle Use Policy",cat:"Policy",sig:true,assigned:9,signed:9,added:"2026-02-16"},
 {id:"d4",name:"Wage Deduction Authorization",cat:"Payroll",sig:true,assigned:22,signed:22,added:"2026-01-05"},
 {id:"d5",name:"Holiday Schedule 2026",cat:"General",sig:false,assigned:22,signed:null,added:"2025-12-15"},
 {id:"d6",name:"Cell Phone and Tablet Policy",cat:"Policy",sig:true,assigned:22,signed:19,added:"2026-10-28"},
 {id:"d7",name:"Fall Protection Refresher Sign-in",cat:"Safety",sig:true,assigned:16,signed:16,added:"2026-11-09"}
];
const OB_FORMS = ["Employee Application","Emergency Contact Form","Direct Deposit Authorization","Employee Handbook Acknowledgment","Wage Deduction Authorization","W-4 and I-9 (in person)"];
const OB = {
 e21:["approved","approved","approved","pending","approved","approved"],
 e22:["approved","pending","notstarted","notstarted","notstarted","notstarted"]
};
const REVIEWS = [
 {emp:"e4",status:"Meeting Scheduled",meet:"2026-12-02"},{emp:"e10",status:"Self-Review Submitted"},
 {emp:"e12",status:"Admin Reviewed"},{emp:"e6",status:"Complete",rating:"Meets expectations"},
 {emp:"e14",status:"Complete",rating:"Exceeds expectations"},{emp:"e17",status:"Not Sent"},
 {emp:"e18",status:"Self-Review Submitted"},{emp:"e9",status:"Not Sent"}
];
const COMPLAINTS = [
 {id:"c1",date:"2026-11-18",cat:"Jobsite conditions",summary:"Porta-john not serviced at Bee Cave site",status:"Resolved",anon:true},
 {id:"c2",date:"2026-11-10",cat:"Equipment",summary:"Skid steer backup alarm not working",status:"Resolved",anon:false},
 {id:"c3",date:"2026-11-21",cat:"Scheduling",summary:"Saturday shifts posted late",status:"Open",anon:true}
];
const NOTIFS = [
 {t:"Signature reminder sent to 3 employees: Cell Phone and Tablet Policy",when:"Tue, Nov 24, 7:00 AM",auto:true,unread:true},
 {t:"Approved timesheets for week ending Nov 20 ready to print for payroll",when:"Tue, Nov 24, 6:00 AM",auto:true,unread:false},
 {t:"PTO request from Trent Wallace added to approval queue with remaining balance",when:"Mon, Nov 23, 6:48 PM",auto:true,unread:false},
 {t:"Review meeting for Trent Wallace added to calendar for Dec 2",when:"Mon, Nov 23, 3:20 PM",auto:true,unread:false},
 {t:"Timesheet sent back to Cody Ferris: missing cost code on Thursday",when:"Mon, Nov 23, 10:15 AM",auto:false,unread:false},
 {t:"Employee Handbook Acknowledgment from Ben Okafor routed to Renee Kowalski for review",when:"Mon, Nov 23, 9:42 AM",auto:true,unread:false},
 {t:"Onboarding packet sent to Jordan Pierce (6 forms)",when:"Mon, Nov 23, 8:00 AM",auto:true,unread:true},
 {t:"Reminder sent to Luis Cardenas: sign and submit timesheet for week ending Nov 20",when:"Mon, Nov 23, 7:05 AM",auto:true,unread:true},
 {t:"Reminder sent to 3 field employees: timesheet for week ending Nov 20 not submitted",when:"Fri, Nov 20, 2:00 PM",auto:true,unread:true}
];
