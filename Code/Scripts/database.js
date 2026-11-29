/*
    Jahleel Roberts  - 2307549
    Toni-Ann Hepburn - 1901760
    Matthew Sullivan  - 2307072
    Nicholas Rose    - 2405383

    Mon @6pm
    Web Programming UE1
    November 26, 2026
    Group Assignment
*/

const default_subjects = [
    { id: "math", name: "Mathematics" },
    { id: "sci", name: "Science" },
    { id: "eng", name: "English" },
    { id: "soc", name: "Social Studies" },
    { id: "cul", name: "Culinary Arts" }
];

const default_users = [
    {
        id: "U001",
        role: "admin",
        name: "Satoru Gojo",
        email: "admin@hmhs.edu.jm",
        password: "Admin@2026",
        subjects: []
    },
    {
        id: "U002",
        role: "teacher",
        name: "Kakashi Hatake",
        email: "k.hatake@hmhs.edu.jm",
        password: "Teacher@2026",
        subjects: ["math"]
    },
    {
        id: "U003",
        role: "teacher",
        name: "Shota Aizawa",
        email: "s.aizawa@hmhs.edu.jm",
        password: "Teacher@2026",
        subjects: ["sci", "math"]
    },
    {
        id: "U004",
        role: "teacher",
        name: "Koro Sensei",
        email: "koro.sensei@hmhs.edu.jm",
        password: "Teacher@2026",
        subjects: ["eng"]
    },
    {
        id: "U005",
        role: "teacher",
        name: "Erwin Smith",
        email: "e.smith@hmhs.edu.jm",
        password: "Teacher@2026",
        subjects: ["soc"]
    },
    {
        id: "U006",
        role: "teacher",
        name: "Sanji Vinsmoke",
        email: "s.vinsmoke@hmhs.edu.jm",
        password: "Teacher@2026",
        subjects: ["cul"]
    }
];

const default_students = [
    { id: "00001", first_name: "Jane", last_name: "Doe", dob: "2014-10-08", guardian_contact: "(876) 123-4567", form: "form1", cohort: "sem1" },
    { id: "00002", first_name: "Andre", last_name: "Campbell", dob: "2014-03-21", guardian_contact: "(876) 438-2291", form: "form1", cohort: "sem1" },
    { id: "00003", first_name: "Shanice", last_name: "Brown", dob: "2012-07-14", guardian_contact: "(876) 352-7710", form: "form3", cohort: "sem1" },
    { id: "00004", first_name: "Kemar", last_name: "Williams", dob: "2011-01-30", guardian_contact: "(876) 881-0423", form: "form4", cohort: "sem2" },
    { id: "00005", first_name: "Tianna", last_name: "Thompson", dob: "2010-11-02", guardian_contact: "(876) 579-3364", form: "form5", cohort: "sem1" },
    { id: "00006", first_name: "Romario", last_name: "Lewis", dob: "2009-08-17", guardian_contact: "(876) 618-0076", form: "form6", cohort: "sem2" },
    { id: "00007", first_name: "Jordan", last_name: "Clarke", dob: "2014-05-19", guardian_contact: "(876) 421-8830", form: "form1", cohort: "sem1" },
    { id: "00008", first_name: "Kayla", last_name: "Reid", dob: "2014-12-02", guardian_contact: "(876) 337-4915", form: "form1", cohort: "sem2" },
    { id: "00009", first_name: "Dwayne", last_name: "Francis", dob: "2014-02-11", guardian_contact: "(876) 560-2278", form: "form1", cohort: "sem1" },
    { id: "00010", first_name: "Abigail", last_name: "Morgan", dob: "2014-08-26", guardian_contact: "(876) 482-9061", form: "form1", cohort: "sem2" },
    { id: "00011", first_name: "Nathaniel", last_name: "Grant", dob: "2014-06-30", guardian_contact: "(876) 395-1147", form: "form1", cohort: "sem1" },
    { id: "00012", first_name: "Brianna", last_name: "Walker", dob: "2014-09-15", guardian_contact: "(876) 724-6603", form: "form1", cohort: "sem2" },
    { id: "00013", first_name: "Rushane", last_name: "Bailey", dob: "2014-04-07", guardian_contact: "(876) 851-3392", form: "form1", cohort: "sem1" },
    { id: "00014", first_name: "Cheyanne", last_name: "Henry", dob: "2013-01-23", guardian_contact: "(876) 267-7418", form: "form2", cohort: "sem2" },
    { id: "00015", first_name: "Marcus", last_name: "Powell", dob: "2013-06-09", guardian_contact: "(876) 903-5526", form: "form2", cohort: "sem1" },
    { id: "00016", first_name: "Ashley", last_name: "Gordon", dob: "2013-10-18", guardian_contact: "(876) 449-0285", form: "form2", cohort: "sem2" },
    { id: "00017", first_name: "Tyrese", last_name: "Johnson", dob: "2013-03-04", guardian_contact: "(876) 612-8841", form: "form2", cohort: "sem1" },
    { id: "00018", first_name: "Naomi", last_name: "Edwards", dob: "2013-11-27", guardian_contact: "(876) 378-2059", form: "form2", cohort: "sem2" },
    { id: "00019", first_name: "Javon", last_name: "Miller", dob: "2013-07-12", guardian_contact: "(876) 535-7714", form: "form2", cohort: "sem1" },
    { id: "00020", first_name: "Shelly-Ann", last_name: "Wright", dob: "2013-05-29", guardian_contact: "(876) 296-4430", form: "form2", cohort: "sem2" },
    { id: "00021", first_name: "Omar", last_name: "Blake", dob: "2013-09-01", guardian_contact: "(876) 817-1962", form: "form2", cohort: "sem1" },
    { id: "00022", first_name: "Daniella", last_name: "Peters", dob: "2012-02-16", guardian_contact: "(876) 354-6087", form: "form3", cohort: "sem2" },
    { id: "00023", first_name: "Rojae", last_name: "Simpson", dob: "2012-12-05", guardian_contact: "(876) 701-3359", form: "form3", cohort: "sem1" },
    { id: "00024", first_name: "Kimberly", last_name: "Davis", dob: "2012-04-22", guardian_contact: "(876) 488-9216", form: "form3", cohort: "sem2" },
    { id: "00025", first_name: "Christopher", last_name: "Hall", dob: "2012-08-31", guardian_contact: "(876) 266-5503", form: "form3", cohort: "sem1" },
    { id: "00026", first_name: "Alicia", last_name: "Green", dob: "2012-10-09", guardian_contact: "(876) 639-7728", form: "form3", cohort: "sem2" },
    { id: "00027", first_name: "Devon", last_name: "Anderson", dob: "2012-06-13", guardian_contact: "(876) 912-4471", form: "form3", cohort: "sem1" },
    { id: "00028", first_name: "Monique", last_name: "Palmer", dob: "2012-01-07", guardian_contact: "(876) 573-0634", form: "form3", cohort: "sem2" },
    { id: "00029", first_name: "Ricardo", last_name: "Marshall", dob: "2011-05-25", guardian_contact: "(876) 345-8192", form: "form4", cohort: "sem1" },
    { id: "00030", first_name: "Samantha", last_name: "Scott", dob: "2011-09-14", guardian_contact: "(876) 827-3045", form: "form4", cohort: "sem2" },
    { id: "00031", first_name: "Jamal", last_name: "Stewart", dob: "2011-03-08", guardian_contact: "(876) 460-7716", form: "form4", cohort: "sem1" },
    { id: "00032", first_name: "Nadine", last_name: "Ferguson", dob: "2011-11-19", guardian_contact: "(876) 694-2280", form: "form4", cohort: "sem2" },
    { id: "00033", first_name: "Orville", last_name: "Murray", dob: "2011-07-02", guardian_contact: "(876) 238-9953", form: "form4", cohort: "sem1" },
    { id: "00034", first_name: "Kadeem", last_name: "Dixon", dob: "2011-02-26", guardian_contact: "(876) 751-6407", form: "form4", cohort: "sem2" },
    { id: "00035", first_name: "Patrice", last_name: "Bennett", dob: "2011-12-12", guardian_contact: "(876) 386-1829", form: "form4", cohort: "sem1" },
    { id: "00036", first_name: "Leighton", last_name: "Russell", dob: "2010-04-18", guardian_contact: "(876) 529-4062", form: "form5", cohort: "sem2" },
    { id: "00037", first_name: "Chanelle", last_name: "Foster", dob: "2010-08-03", guardian_contact: "(876) 873-5518", form: "form5", cohort: "sem1" },
    { id: "00038", first_name: "Damion", last_name: "Barrett", dob: "2010-01-29", guardian_contact: "(876) 417-3376", form: "form5", cohort: "sem2" },
    { id: "00039", first_name: "Kerry-Ann", last_name: "Mitchell", dob: "2010-06-21", guardian_contact: "(876) 662-0894", form: "form5", cohort: "sem1" },
    { id: "00040", first_name: "Aaliyah", last_name: "Cole", dob: "2010-10-15", guardian_contact: "(876) 305-7741", form: "form5", cohort: "sem2" },
    { id: "00041", first_name: "Peter-John", last_name: "Graham", dob: "2010-03-11", guardian_contact: "(876) 948-2265", form: "form5", cohort: "sem1" },
    { id: "00042", first_name: "Gareth", last_name: "Nelson", dob: "2009-05-06", guardian_contact: "(876) 281-6630", form: "form6", cohort: "sem2" },
    { id: "00043", first_name: "Alexis", last_name: "Taylor", dob: "2009-09-23", guardian_contact: "(876) 594-1187", form: "form6", cohort: "sem1" },
    { id: "00044", first_name: "Tajay", last_name: "Brooks", dob: "2009-02-14", guardian_contact: "(876) 736-8452", form: "form6", cohort: "sem2" },
    { id: "00045", first_name: "Renee", last_name: "Salmon", dob: "2009-12-28", guardian_contact: "(876) 423-5079", form: "form6", cohort: "sem1" },
    { id: "00046", first_name: "Winston", last_name: "Chambers", dob: "2009-07-10", guardian_contact: "(876) 867-3314", form: "form6", cohort: "sem2" },
    { id: "00047", first_name: "Yanique", last_name: "Hamilton", dob: "2009-04-01", guardian_contact: "(876) 351-9926", form: "form6", cohort: "sem1" },
    { id: "00048", first_name: "Dane", last_name: "Rowe", dob: "2009-10-30", guardian_contact: "(876) 619-4708", form: "form6", cohort: "sem2" },
    { id: "00049", first_name: "Shaniqua", last_name: "Lawrence", dob: "2009-01-17", guardian_contact: "(876) 482-3651", form: "form6", cohort: "sem1" },
    { id: "00050", first_name: "Tevin", last_name: "Forbes", dob: "2009-06-05", guardian_contact: "(876) 705-8832", form: "form6", cohort: "sem2" }
];

const default_grades = [
    { student_id: "00001", math: 78, sci: 82, eng: 90, soc: 74, cul: 88 },
    { student_id: "00002", math: 65, sci: 70, eng: 58, soc: 72, cul: 80 },
    { student_id: "00003", math: 92, sci: 88, eng: 85, soc: 90, cul: 76 },
    { student_id: "00004", math: 55, sci: 61, eng: 67, soc: 59, cul: 73 },
    { student_id: "00005", math: 57, sci: 63, eng: 63, soc: 67, cul: 50 },
    { student_id: "00006", math: 73, sci: 73, eng: 71, soc: 67, cul: 72 },
    { student_id: "00007", math: 98, sci: 99, eng: 99, soc: 90, cul: 99 },
    { student_id: "00008", math: 75, sci: 68, eng: 87, soc: 70, cul: 71 },
    { student_id: "00009", math: 61, sci: 72, eng: 58, soc: 79, cul: 73 },
    { student_id: "00010", math: 66, sci: 72, eng: 68, soc: 71, cul: 71 },
    { student_id: "00011", math: 87, sci: 80, eng: 84, soc: 66, cul: 87 },
    { student_id: "00012", math: 63, sci: 78, eng: 78, soc: 70, cul: 70 },
    { student_id: "00013", math: 73, sci: 89, eng: 91, soc: 91, cul: 87 },
    { student_id: "00014", math: 59, sci: 81, eng: 70, soc: 70, cul: 73 },
    { student_id: "00015", math: 69, sci: 79, eng: 85, soc: 84, cul: 82 },
    { student_id: "00016", math: 60, sci: 63, eng: 71, soc: 66, cul: 62 },
    { student_id: "00017", math: 81, sci: 73, eng: 78, soc: 83, cul: 80 },
    { student_id: "00018", math: 88, sci: 72, eng: 90, soc: 79, cul: 96 },
    { student_id: "00019", math: 49, sci: 70, eng: 64, soc: 69, cul: 51 },
    { student_id: "00020", math: 82, sci: 71, eng: 82, soc: 74, cul: 70 },
    { student_id: "00021", math: 90, sci: 84, eng: 91, soc: 86, cul: 77 },
    { student_id: "00022", math: 87, sci: 96, eng: 84, soc: 92, cul: 95 },
    { student_id: "00023", math: 94, sci: 87, eng: 84, soc: 85, cul: 78 },
    { student_id: "00024", math: 66, sci: 58, eng: 59, soc: 62, cul: 78 },
    { student_id: "00025", math: 85, sci: 84, eng: 80, soc: 75, cul: 77 },
    { student_id: "00026", math: 85, sci: 87, eng: 95, soc: 86, cul: 84 },
    { student_id: "00027", math: 96, sci: 76, eng: 84, soc: 85, cul: 89 },
    { student_id: "00028", math: 60, sci: 68, eng: 68, soc: 62, cul: 54 },
    { student_id: "00029", math: 73, sci: 81, eng: 91, soc: 83, cul: 70 },
    { student_id: "00030", math: 72, sci: 68, eng: 60, soc: 63, cul: 80 },
    { student_id: "00031", math: 70, sci: 80, eng: 66, soc: 68, cul: 66 },
    { student_id: "00032", math: 86, sci: 85, eng: 70, soc: 87, cul: 74 },
    { student_id: "00033", math: 58, sci: 74, eng: 56, soc: 79, cul: 72 },
    { student_id: "00034", math: 78, sci: 81, eng: 77, soc: 68, cul: 61 },
    { student_id: "00035", math: 50, sci: 61, eng: 58, soc: 58, cul: 64 },
    { student_id: "00036", math: 93, sci: 94, eng: 75, soc: 88, cul: 78 },
    { student_id: "00037", math: 88, sci: 74, eng: 89, soc: 92, cul: 86 },
    { student_id: "00038", math: 60, sci: 71, eng: 79, soc: 63, cul: 62 },
    { student_id: "00039", math: 75, sci: 72, eng: 71, soc: 63, cul: 75 },
    { student_id: "00040", math: 64, sci: 52, eng: 55, soc: 64, cul: 54 },
    { student_id: "00041", math: 54, sci: 63, eng: 54, soc: 67, cul: 43 },
    { student_id: "00042", math: 57, sci: 56, eng: 51, soc: 62, cul: 50 },
    { student_id: "00043", math: 78, sci: 71, eng: 83, soc: 82, cul: 86 },
    { student_id: "00044", math: 54, sci: 68, eng: 66, soc: 56, cul: 63 },
    { student_id: "00045", math: 75, sci: 80, eng: 68, soc: 82, cul: 83 },
    { student_id: "00046", math: 61, sci: 56, eng: 45, soc: 50, cul: 64 },
    { student_id: "00047", math: 52, sci: 71, eng: 68, soc: 52, cul: 65 },
    { student_id: "00048", math: 67, sci: 74, eng: 73, soc: 52, cul: 56 },
    { student_id: "00049", math: 79, sci: 89, eng: 77, soc: 78, cul: 94 },
    { student_id: "00050", math: 63, sci: 59, eng: 64, soc: 68, cul: 64 }
];

const default_finances = [
    { student_id: "00001", tuition: 80000, amount_paid: 80000, last_payment: "2026-11-12" },
    { student_id: "00002", tuition: 80000, amount_paid: 30000, last_payment: "2026-10-04" },
    { student_id: "00003", tuition: 80000, amount_paid: 50000, last_payment: "2026-09-20" },
    { student_id: "00004", tuition: 85000, amount_paid: 0, last_payment: "" },
    { student_id: "00005", tuition: 85000, amount_paid: 85000, last_payment: "2026-09-05" },
    { student_id: "00006", tuition: 90000, amount_paid: 0, last_payment: "" },
    { student_id: "00007", tuition: 80000, amount_paid: 0, last_payment: "" },
    { student_id: "00008", tuition: 80000, amount_paid: 20000, last_payment: "2026-10-15" },
    { student_id: "00009", tuition: 80000, amount_paid: 80000, last_payment: "2026-10-30" },
    { student_id: "00010", tuition: 80000, amount_paid: 70000, last_payment: "2026-10-24" },
    { student_id: "00011", tuition: 80000, amount_paid: 80000, last_payment: "2026-09-23" },
    { student_id: "00012", tuition: 80000, amount_paid: 80000, last_payment: "2026-11-01" },
    { student_id: "00013", tuition: 80000, amount_paid: 50000, last_payment: "2026-11-07" },
    { student_id: "00014", tuition: 80000, amount_paid: 75000, last_payment: "2026-09-13" },
    { student_id: "00015", tuition: 80000, amount_paid: 0, last_payment: "" },
    { student_id: "00016", tuition: 80000, amount_paid: 80000, last_payment: "2026-09-12" },
    { student_id: "00017", tuition: 80000, amount_paid: 0, last_payment: "" },
    { student_id: "00018", tuition: 80000, amount_paid: 40000, last_payment: "2026-11-09" },
    { student_id: "00019", tuition: 80000, amount_paid: 75000, last_payment: "2026-11-25" },
    { student_id: "00020", tuition: 80000, amount_paid: 80000, last_payment: "2026-09-04" },
    { student_id: "00021", tuition: 80000, amount_paid: 20000, last_payment: "2026-10-16" },
    { student_id: "00022", tuition: 80000, amount_paid: 55000, last_payment: "2026-11-08" },
    { student_id: "00023", tuition: 80000, amount_paid: 80000, last_payment: "2026-11-19" },
    { student_id: "00024", tuition: 80000, amount_paid: 50000, last_payment: "2026-11-12" },
    { student_id: "00025", tuition: 80000, amount_paid: 55000, last_payment: "2026-10-08" },
    { student_id: "00026", tuition: 80000, amount_paid: 60000, last_payment: "2026-11-11" },
    { student_id: "00027", tuition: 80000, amount_paid: 80000, last_payment: "2026-10-04" },
    { student_id: "00028", tuition: 80000, amount_paid: 80000, last_payment: "2026-10-26" },
    { student_id: "00029", tuition: 85000, amount_paid: 85000, last_payment: "2026-09-08" },
    { student_id: "00030", tuition: 85000, amount_paid: 65000, last_payment: "2026-09-24" },
    { student_id: "00031", tuition: 85000, amount_paid: 15000, last_payment: "2026-11-04" },
    { student_id: "00032", tuition: 85000, amount_paid: 85000, last_payment: "2026-11-15" },
    { student_id: "00033", tuition: 85000, amount_paid: 0, last_payment: "" },
    { student_id: "00034", tuition: 85000, amount_paid: 85000, last_payment: "2026-10-11" },
    { student_id: "00035", tuition: 85000, amount_paid: 85000, last_payment: "2026-10-03" },
    { student_id: "00036", tuition: 85000, amount_paid: 85000, last_payment: "2026-10-23" },
    { student_id: "00037", tuition: 85000, amount_paid: 0, last_payment: "" },
    { student_id: "00038", tuition: 85000, amount_paid: 0, last_payment: "" },
    { student_id: "00039", tuition: 85000, amount_paid: 85000, last_payment: "2026-09-02" },
    { student_id: "00040", tuition: 85000, amount_paid: 85000, last_payment: "2026-10-01" },
    { student_id: "00041", tuition: 85000, amount_paid: 85000, last_payment: "2026-09-16" },
    { student_id: "00042", tuition: 90000, amount_paid: 90000, last_payment: "2026-11-11" },
    { student_id: "00043", tuition: 90000, amount_paid: 65000, last_payment: "2026-10-11" },
    { student_id: "00044", tuition: 90000, amount_paid: 15000, last_payment: "2026-10-22" },
    { student_id: "00045", tuition: 90000, amount_paid: 90000, last_payment: "2026-09-28" },
    { student_id: "00046", tuition: 90000, amount_paid: 75000, last_payment: "2026-11-26" },
    { student_id: "00047", tuition: 90000, amount_paid: 0, last_payment: "" },
    { student_id: "00048", tuition: 90000, amount_paid: 50000, last_payment: "2026-10-20" },
    { student_id: "00049", tuition: 90000, amount_paid: 90000, last_payment: "2026-10-16" },
    { student_id: "00050", tuition: 90000, amount_paid: 90000, last_payment: "2026-10-26" }
];

function setup_database(){
    if(localStorage.getItem("hmhs_users") == null){
        save_table("users", default_users);
        save_table("subjects", default_subjects);
        save_table("students", default_students);
        save_table("grades", default_grades);
        save_table("finances", default_finances);
        save_table("messages", []);
    }
}

function get_table(name){
    let data = localStorage.getItem("hmhs_" + name);

    if(data == null){
        return [];
    }
    return JSON.parse(data);
}

function save_table(name, data){
    localStorage.setItem("hmhs_" + name, JSON.stringify(data));
}

function get_record(name, key, value){
    let table = get_table(name);

    for(let i = 0; i < table.length; i++){
        if(table[i][key] == value){
            return table[i];
        }
    }
    return null;
}

function add_record(name, record){
    let table = get_table(name);
    table.push(record);
    save_table(name, table);
}

function update_record(name, key, value, new_record){
    let table = get_table(name);

    for(let i = 0; i < table.length; i++){
        if(table[i][key] == value){
            table[i] = new_record;
            save_table(name, table);
            return true;
        }
    }
    return false;
}

function delete_record(name, key, value){
    let table = get_table(name);

    for(let i = 0; i < table.length; i++){
        if(table[i][key] == value){
            table.splice(i, 1);
            break;
        }
    }
    save_table(name, table);
}

function new_student_id(){
    let students = get_table("students");
    let highest = 0;

    for(let i = 0; i < students.length; i++){
        let id = parseInt(students[i].id);

        if(id > highest){
            highest = id;
        }
    }
    let new_id = (highest + 1).toString();

    while(new_id.length < 5){
        new_id = "0" + new_id;
    }
    return new_id;
}

function reset_database(){
    localStorage.removeItem("hmhs_users");
    setup_database();
}

setup_database();