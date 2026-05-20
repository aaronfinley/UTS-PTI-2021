let menu=[];
let fixedmenu=['Nasi Goreng','Nasi Padang'];
let tbody = document.getElementById("tableOrder");
let modal = document.getElementById("edit-modal");
localStorage.setItem("menu",JSON.stringify(fixedmenu));

document.getElementById("addFood").addEventListener("submit",(el)=>{
        el.preventDefault();
        AddFood();
        Read();
        document.getElementById("addFood").reset();
});

function AddFood()
{
    let storage = JSON.parse(localStorage.getItem("menu"));
    let food = document.getElementById("name").value;
    if(food == '')
    {
        alert("Masukkan nama makanan!");
    }
    else
    {
        if(storage == null)
        {
            menu.push(food);
            localStorage.setItem("menu",JSON.stringify(menu));
            alert('A Food menu is added successfully');
        }
        else
        {
            menu = JSON.parse(localStorage.getItem("menu"));
            menu.push(food);
            localStorage.setItem("menu",JSON.stringify(menu));
            alert('A Food menu was added successfully');
        }
    }
}

function Read()
{
    rfood.style.display = "none";
    modal.style.display = "none";
    tbody.innerHTML = '';
    let menu2 = JSON.parse(localStorage.getItem("menu"));
    if(menu2 != null)
    {
        for(let i = 0 ; i < menu2.length ; i++)
        {
            let count = i + 1;
            let num = '<td>'+count+'</td>';
            let name = '<td>'+menu2[i]+'</td>';
            let action = '<td><button onclick="Update('+i+')" id="myBtn" class="button-edit">Edit</button> || <button onclick="Delete('+i+')" class="button-delete">Delete</button></td>'
            let newRow = '<tr>'+num+name+action+'</tr>';
            tbody.innerHTML += newRow;
        }
    }
}

function Update(index)
{
    modal.innerHTML = '';
    let menu3 = JSON.parse(localStorage.getItem("menu"));
    for(let i = 0 ; i < menu3.length ; i++)
    {
        if(i == index)
        {
        modal.style.display = "block";
        let newDiv = '<div class="modal-content"><input type="text" required autocomplete="off" id="newMenu" placeholder="Ubah nama makanan..."><button type="submit" onclick="Update2('+i+')" class="button-add m-edit">Update</button><button type="submit" onclick="Read()" class="button-delete">Cancel</button></div>'
        modal.innerHTML += newDiv;
        }
    }
}

function Update2(index)
{
    let menu4 = JSON.parse(localStorage.getItem("menu"));
    menu4[index] = document.getElementById("newMenu").value;
    if(menu4[index] == '')
    {
        alert("Tekan Cancel jika tidak ingin mengubah menu makanan");
    }
    else
    {
        localStorage.setItem("menu",JSON.stringify(menu4));
        Read();
        modal.style.display = "none";
        alert("A Food menu was edited successfully");
    }
}

function Delete(index)
{
    let menu5 = JSON.parse(localStorage.getItem("menu"));
    menu5.splice(index, 1);
    localStorage.setItem("menu",JSON.stringify(menu5));
    Read();
    alert('A Food menu was deleted successfully');
}

let rfood = document.getElementById("rfood-modal");
let btn = document.getElementById("muncul-rfood");
btn.onclick = function()
{
    let menu6 = JSON.parse(localStorage.getItem("menu"));
    let rfoodtable = document.getElementById("rfood-table");
    rfoodtable.innerHTML = '';
    let tdMax = 0;

    if(menu6 == null || menu6 == '' || menu6.length <3)
    {
        alert('Masukkan data makanan terlebih dahulu (minimal 3 menu)');
    }
    else
    {
        while(tdMax<3)
        {
            rfoodtable.innerHTML += '<td>'+menu6[Math.floor(Math.random() * menu6.length)]+'</td>'
            tdMax++;
        }
        rfood.style.display = "block";
    }
    
}

