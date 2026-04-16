let form = document.querySelector(".formMainContainer");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    // console.log(e);
    // console.log(new FormData(form).get("plan"));
    // console.log(new FormData(form).get("recipe"));
});

/*  burada form un sumbit olduktan sonra sayfayı yenilemesini engelliyoruz, 
seçilen ve girilen değerlerin consolda gözükmesini sağlıyoruz*/


// const recipeSwitcher = function(e){
//     console.log(e.target);
// };

// const recipeSwitcher = (e)=>{
//     console.log(e.target);
// };

let SwitchBoxButtons = document.querySelectorAll(".recipeSwitchBoxButton");

SwitchBoxButtons?.forEach((switchButton)=>{
    switchButton.removeEventListener("click",recipeSwitcher);
    switchButton.addEventListener("click",recipeSwitcher);
});

function recipeSwitcher(e){
    let switchInput = document.querySelector("#switchToggleBox");
    console.log(switchInput);
    console.log(e.target);
    if(e.target.classList.contains("monthlySwitchButton")){
        console.log("aylık")
        switchInput.checked = false;
    }
    else if(e.target.classList.contains("yearlySwitchButton")){
        console.log("yıllık")
        switchInput.checked = true;
    };
};
/*  Burada İkinici sayfamızdaki label ları switch input umuza bağlıyoruz. */

document.querySelectorAll(".nextButtonPageOne")?.forEach(buttons=>{
    buttons.addEventListener("click",()=>{
        let inputs = [...document.querySelectorAll(".inputField")];
        console.log(inputs);
        inputs.forEach(item=>{
            if(item.value.trim()===""){
                console.log("Bos :",item)
                item.classList.add("inputFieldMustBeFilled");
                item.previousElementSibling.querySelector(".requiredText").classList.remove("hidden");
            }
            else if(item.value.trim()!==""){
                console.log("Dolu :",item)
                item.classList.remove("inputFieldMustBeFilled");
                item.previousElementSibling.querySelector(".requiredText").classList.add("hidden");
            }
        })
        
        let isHave = [...document.querySelectorAll(".inputField")].every(i=> {return i.value.trim() !== ""})
        console.log("isHave :",isHave)
        
        if(isHave){
            console.log("boş yok");
            [...document.querySelector(".navContainer").querySelectorAll("li")][0].classList.remove("activePage");
            [...document.querySelector(".navContainer").querySelectorAll("li")][1].classList.add("activePage");
            document.querySelector(".containerOne").classList.add("dNone");
            document.querySelector(".containerTwo").classList.remove("dNone");

            let pageOneValues = [];
            [...document.querySelectorAll(".inputField")].forEach(item=>{
                pageOneValues.push(item.value);
            });
            localStorage.setItem("pageOneValues",JSON.stringify(pageOneValues));
        }
    })
})
/* Burada ilk sayfamızdaki nex butona event ekleyerek gereklilikleri ve sonrasında yapılacakları yapıyoruz,
    form daki value leri local e kaydediyoruz.*/


document.querySelectorAll(".previousButtonPageTwo")?.forEach(buttons=>{
    buttons.addEventListener("click",()=>{
        console.log("geri tıklandı");
        [...document.querySelector(".navContainer").querySelectorAll("li")][1].classList.remove("activePage");
        [...document.querySelector(".navContainer").querySelectorAll("li")][0].classList.add("activePage");
        document.querySelector(".containerOne").classList.remove("dNone");
        document.querySelector(".containerTwo").classList.add("dNone");
    });
});

document.querySelectorAll(".nextButtonPageTwo")?.forEach(buttons=>{
    buttons.addEventListener("click",()=>{
        console.log("ileri tıklandı");
        [...document.querySelector(".navContainer").querySelectorAll("li")][1].classList.remove("activePage");
        [...document.querySelector(".navContainer").querySelectorAll("li")][2].classList.add("activePage");
        document.querySelector(".containerTwo").classList.add("dNone");
        document.querySelector(".containerThree").classList.remove("dNone");

        let pageTwoValues = [];
        [...document.querySelectorAll(".planRadioInputs")].forEach(item=>{
            if(item.checked)pageTwoValues.push(item.value);
        });
        pageTwoValues.push(document.querySelector(".switchContainer").querySelector("input").checked)
        localStorage.setItem("pageTwoValues",JSON.stringify(pageTwoValues));

        console.log(JSON.parse(localStorage.getItem("pageTwoValues"))[1])
        if(JSON.parse(localStorage.getItem("pageTwoValues"))[1]){
            document.querySelectorAll(".activePlanTextTwo").forEach(item=>{item.classList.add("dNone")});
            document.querySelectorAll(".yearlyPlanTextTwo").forEach(item=>{item.classList.remove("dNone")});
        }
        else{
            document.querySelectorAll(".activePlanTextTwo").forEach(item=>{item.classList.remove("dNone")});
            document.querySelectorAll(".yearlyPlanTextTwo").forEach(item=>{item.classList.add("dNone")});
        }
    })
});
/* burada ikinci sayfamızdaki geri ve ileri butonlarının yapacağı eylemleri tanımlıyoruz 
    ve next lerken local e kaydediyoruz, ikinci sayfada yıllık veya aylık ne seçildi ise 
    ona göre fiyatları üçüncü sayfada gösteriyoruz*/


document.querySelectorAll(".previousButtonPagethree")?.forEach(buttons=>{
    buttons.addEventListener("click",()=>{
        console.log("geri tıklandı");
        [...document.querySelector(".navContainer").querySelectorAll("li")][2].classList.remove("activePage");
        [...document.querySelector(".navContainer").querySelectorAll("li")][1].classList.add("activePage");
        document.querySelector(".containerTwo").classList.remove("dNone");
        document.querySelector(".containerThree").classList.add("dNone");
    })
})
document.querySelectorAll(".nextButtonPagethree")?.forEach(buttons=>{
    buttons.addEventListener("click",()=>{
        console.log("ileri tıklandı");
        [...document.querySelector(".navContainer").querySelectorAll("li")][2].classList.remove("activePage");
        [...document.querySelector(".navContainer").querySelectorAll("li")][3].classList.add("activePage");
        document.querySelector(".containerThree").classList.add("dNone");
        document.querySelector(".containerFour").classList.remove("dNone");
        
        let pageThreeValues = [];
        [...document.querySelectorAll(".planCheckboxInputs")].forEach(item=>{
            if(item.checked)pageThreeValues.push(item.value);
        });
        localStorage.setItem("pageThreeValues",JSON.stringify(pageThreeValues));
        /* Buranın aşağısında, bu ve önceki sayfadan aldığımız bilgileri bir sonraki fatura sayfasında kullanıyoruz */
        console.log("4.sayfaya geçildi")
        let pageTwoLocal = JSON.parse(localStorage.getItem("pageTwoValues"));
        let pageThreeLocal = JSON.parse(localStorage.getItem("pageThreeValues"));
        console.log(pageTwoLocal);
        console.log(pageThreeLocal);
        document.querySelector(".firstPachNameTime").innerHTML=`${pageTwoLocal[0].charAt(0).toUpperCase()+pageTwoLocal[0].slice(1)}(${pageTwoLocal[1]===true? "Yearly" : "Monthly"})`
        let currentPlanPrice;
        switch(pageTwoLocal[0]){
            case "arcade": currentPlanPrice = pageTwoLocal[1]? 90 : 9 ; break; 
            case "advanced": currentPlanPrice = pageTwoLocal[1]? 120 : 12 ; break; 
            case "pro": currentPlanPrice = pageTwoLocal[1]? 150 : 15 ; break; 
        }
        document.querySelector(".firstPachPrice").innerHTML=`$${currentPlanPrice}/${pageTwoLocal[1]? "yr" : "mo"}`;
        
        [...document.querySelectorAll(".extraPach")].forEach(item=>{item.remove()})
        let totalExtrasPrice =0;
        pageThreeLocal.forEach(item=>{
            let newItem = item.split(",");
            console.log(newItem[0])
            console.log(newItem[1])
            totalExtrasPrice += Number(String(newItem[1])+String(pageTwoLocal[1]? 0 : ""));
            
            let extraBıllItems = document.createElement("div");
            extraBıllItems.classList.add("extraPach");
            extraBıllItems.innerHTML=`
            <p class="extraPachName ">${newItem[0]}</p>
            <p class="extraPachPrice ">+$${newItem[1]}${pageTwoLocal[1]? 0 : ""}/${pageTwoLocal[1]? "yr" : "mo"}</p>
            `;
            document.querySelector(".billContainer").insertAdjacentElement("beforeend",extraBıllItems);
        })
        console.log(totalExtrasPrice);
        document.querySelector(".totalTime").innerHTML=`Total (per ${pageTwoLocal[1]?"year":"month"})`;
        document.querySelector(".totalPrice").innerHTML=`+$${(currentPlanPrice+totalExtrasPrice)}/${pageTwoLocal[1]?"yr":"mo"}`;
        
    })
})
    /* burada üçüncü sayfamızdaki geri ve ileri butonlarının yapacağı eylemleri tanımlıyoruz,
    next lerken local e kaydediyoruz.*/
document.querySelectorAll(".specialChangeButton")?.forEach(buttons=>{
    buttons.addEventListener("click",()=>{
        console.log("change e basıldı");
        [...document.querySelector(".navContainer").querySelectorAll("li")][3].classList.remove("activePage");
        [...document.querySelector(".navContainer").querySelectorAll("li")][1].classList.add("activePage");
        document.querySelector(".containerTwo").classList.remove("dNone");
        document.querySelector(".containerFour").classList.add("dNone");
    })
})
document.querySelectorAll(".previousButtonPageFour")?.forEach(buttons=>{
    buttons.addEventListener("click",()=>{
        console.log("geri tıklandı");
        [...document.querySelector(".navContainer").querySelectorAll("li")][3].classList.remove("activePage");
        [...document.querySelector(".navContainer").querySelectorAll("li")][2].classList.add("activePage");
        document.querySelector(".containerThree").classList.remove("dNone");
        document.querySelector(".containerFour").classList.add("dNone");
    })
})
document.querySelector(".formMainContainer")?.addEventListener("submit",()=>{
    console.log("bitir tıklandı");
    document.querySelector(".containerFive").classList.remove("dNone");
    document.querySelector(".containerFour").classList.add("dNone");
})
/* burada dördüncü sayfamızdaki geri , submit ve change butonlarının yapacağı eylemleri tanımlıyoruz*/