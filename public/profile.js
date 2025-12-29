console.log("yes working")
const token   = localStorage.getItem("token")
window.onload = ()=>{
    fillData()
}

async function fillData(){
    try {
        const response = await axios.get("http://localhost:2000/profile/fill",{headers:{token}})
        const name  = document.getElementById("nameUser")
        const email = document.getElementById("emailUser")
        const skills  = document.getElementById("skillsUser")
        const education = document.getElementById("educationUser")
        const experience = document.getElementById("experienceUser")
        
        name.value = response.data.data.name || ""
        email.value = response.data.data.email || ""
        if(response.data.dataInfo != null){
        skills.value = response.data.dataInfo.skills  || ""
        education.value = response.data.dataInfo.education || ""
        experience.value= response.data.dataInfo.experience || ""}
    } catch (error) {
        console.log(error)
    }

}

async function updateProfile(event){
        event.preventDefault()
        const data = {
            name:document.getElementById("nameUser").value,
            skills  :document.getElementById("skillsUser").value,
            education : document.getElementById("educationUser").value,
            experience : document.getElementById("experienceUser").value
        }
        try {
            const updating = await axios.post("http://localhost:2000/profile/update",data,{headers:{token}})
            alert(updating.data.msg)
            fillData()
        } catch (error) {
            console.log(error.response.data)

        }
        

    
}