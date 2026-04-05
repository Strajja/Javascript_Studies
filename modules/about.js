class Person{
    constructor(fName,lName){
        this.firstName=fName;
        this.lastName=lName;
    }
    getName(){
        return this.firstName+" "+this.lastName;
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

let JSONtext='{"programmingLanguages":['+
    '{"language":"C++", "learned":"highschool"},'+
    '{"language":"java","learned":"college"},'+
    '{"language":"C#","learned":"highschool"},'+
    '{"language":"python","learned":"college"}'+
']}';
const list=JSON.parse(JSONtext);

let studyList=list.programmingLanguages;

let text="<table style=''>";

function typeList(){
for(let i=0;i<studyList.length;i++){
    text+="<tr><td>"+
    studyList[i].language+"</td>"+
    "<td>"+studyList[i].learned+"</td>";
}
text+="</table>";
}
typeList();
let p=new Person("Strahinja","Stefanović");
let s=new Studies("C++","highschool");
let intro="<br><p>"+p.getName()+"</p><br>";

document.getElementById('show').innerHTML=intro+text;


