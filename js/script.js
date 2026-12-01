const loot = []

const partyMembers = document.getElementById("partymembers");

const lootName = document.getElementById("LootName");

const lootNumber = document.getElementById("lootValue");

const addLootButton = document.getElementById("addlootButton");

const splitButton = document.getElementById("splitButton");

const validationMessage = document.getElementById("validationMessage");

const splitMessage = document.getElementById("splitMessage");

const lootPerMember = document.getElementById("lootPerMember");

const list = document.getElementById("list");

const total = document.getElementById("TotalLoot");

function addLoot()
{
    const itemName = lootName.value;
    const itemValue = Number(lootNumber.value);

    if (itemName === "" )
    {
        validationMessage.innerHTML = "you need to enter an item name";
    }
    else if (lootNumber.value === "" || isNaN(itemValue))
    {
        validationMessage.innerHTML = "you need to enter a valid number";
    }
    else if (itemValue < 0)
    {
        validationMessage.innerHTML = "must be a postive number";
    }
    else 
    { 
    loot.push({name: itemName, value: itemValue});
    validationMessage.innerHTML = "";
    lootName.value = "";
    lootNumber.value = "";
    renderLoot();
    }
}

function renderLoot()
{
        let totalValue = 0;
        let lootList = "";

    for (let i = 0; i < loot.length; i++)
    {
        lootList += "[" + (i + 1) + "] " + loot[i].name + " - " + loot[i].value + "<br>";
        totalValue += loot[i].value;
    }

    total.innerHTML = totalValue;
    list.innerHTML = lootList;
    
}
function splitloot()
{
    const party = numbers(partyMembers.value);
    let totalValue = 0;
    

    if (partyMembers.value === "" || isnan(party) )
    {
        splitMessage.innerHTML = "you need to enter a number of party members";
    }
    else if (!Number.isInteger(members))
    {
        splitMessage.innerHTML = "you need to enter a whole number";
    }
    else if (members < 1)
    {
        splitMessage.innerHTML = "Must be atleast more then 1 party member";
    }
    else if (loot.length === 0)
    {
        splitMessage.innerHTML = "You must add loot to split it for the party";
    }
    else 
    { 
        for (let i = 0; i < loot.length; i++)
        {
            totalValue += loot[i].value;
        }
        splitMessage.innerHTML = "";
        total.innerHTML = totalvalue.toFixed(2);
        lootPerMember.innerHTML = (totalValue / members).toFixed(2);



    }
}
addLootButton.addEventListener("click", addLoot)
splitButton.addEventListener("click", splitloot)