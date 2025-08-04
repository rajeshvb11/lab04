function submit(){
    var fullname=document.getElementById('fullname');
    console.log(fullname.value)
    var fathername=document.getElementById('fathername');
    console.log(fathername.value)
    var mothername=document.getElementById('mothername');
    console.log(mother.value)
    var coures=document.getAnimations('coures.value');
    console.log(coures.value)
    var age=document.getElementById('age');
    console.log(age.value)
    var dob=document.getElementById('dob');
    console.log(dob.value)
    var dob=document.getElementById('address');
    console.log(address.value)  
    var dob=document.getElementById('email');
    console.log(email.value)
    var dob=document.getElementById('phno');
    console.log(phno.value)
    var dob=document.getElementById('gnder');
    console.log(gender.value) 
    var dob=document.getElementById('bloodgroup');
    console.log(bloodgroup.value)

    const fullnameRegex = /^[a-zA-Z]{2,30}$/.test(fullname.value);
    const fathernameRegex = /^[a-zA-Z]{2,30}$/.test(fathername.value);
    const mothernameRegex = /^[a-zA-Z]{2,30}$/.test(mothername.value)
    const ageRegex =/^[0-9]{1,3}$/.test(age.value);
    const dobRegex =/^d(4)-\d(2)-\d(2)$/.test(dob.value);
    const addressRegex = /^[a-zA-Z]{2,30}$/.test(address.value);
    const emailRegex =/^[a-zA-Z]{2,30}$/.test(email.value);



}