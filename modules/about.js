class Person{
    constructor(fName,lName,aboutMe){
        this.firstName=fName;
        this.lastName=lName;
        this.about=aboutMe;
    }
    getName(){
        return this.firstName+" "+this.lastName;
    }
    getAbout(){
        let text="ierjg9jer9gjpioerjpofpoiejrgipojer9g3jroipgjoierjoip3iorjg";
        return "<p>"+text+"</p>"
    }
}

class Studies{
    constructor(sLanguage,sLearned){
        this.language=sLanguage;
        this.learned=sLearned;
    }

    getStudies(){
        return `Programming language ${this.language} learned in ${this.learned}`
    }
}

const aboutme={
JSONtext:'{"programmingLanguages":['+
    '{"language":"C++", "learned":"highschool"},'+
    '{"language":"Java","learned":"college"},'+
    '{"language":"C#","learned":"highschool"},'+
    '{"language":"Python","learned":"college"},'+
    '{"language":"PHP","learned":"college"},'+
    '{"language":"HTML5","learned":"highschool"},'+
    '{"language":"Javascript","learned":"highschool"},'+
    '{"language":"CSS","learned":"highschool"},'+
    '{"language":"SQL","learned":"highschool"}'+
']}',
table:"<table>",
info:""
};

aboutme.list = JSON.parse(aboutme.JSONtext);
aboutme.studyList = aboutme.list.programmingLanguages;

function typeList(){
for(let i=0;i<aboutme.studyList.length;i++){
    aboutme.table+=aboutme.info+"<tr><td>"+
    aboutme.studyList[i].language+"</td>"+
    "<td>"+aboutme.studyList[i].learned+"</td>";
}
aboutme.table+="</table>";
}

setTimeout(() => {
    aboutme.info = "<tr class='color-changing'><th>Language</th><th>Learned</th></tr>";
    
    let currentTable = "<table border='1'>";
    currentTable += aboutme.info;

    for (let i = 0; i < aboutme.studyList.length; i++) {
        currentTable += "<tr><td>" + 
            aboutme.studyList[i].language + "</td><td>" + 
            aboutme.studyList[i].learned + "</td></tr>";
    }
    currentTable += "</table>";
    let intro = "<br><h3>" + p.getName() + "</h3><br>" + p.getAbout();
    document.getElementById('show').innerHTML = intro + currentTable;

}, 3000);

typeList();


let p=new Person("Strahinja","Stefanović");
let s=new Studies("C++","highschool");
let intro="<br><h3 style='text-align=center';>"+p.getName()+"</h3><br>"+p.getAbout();

document.getElementById('show').innerHTML=intro+aboutme.table;