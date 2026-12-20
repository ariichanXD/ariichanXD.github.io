function getRawData() {
    return {
		timePlayed: 0,
        points: E("e6e7"),
        upgradeCount: 0,
        lvlXp: E(1),

		hyper: {
			points: E(2e37),
			total: E(2e37),
			upgrades: 0,
			unlocked: false,
			prestiged: true,
		},
    }
}

var player = getRawData()

function save() {
    const saveData = encodeURIComponent(JSON.stringify(player))
    localStorage.setItem("game-data_player", btoa(saveData))
    console.log("game saved")
}

function fixSave() {
	defaultData = getRawData();
	fixData(defaultData, player);
}

function fixData(defaultData, newData) {
	for (item in defaultData) {
		if (defaultData[item] == null) {
			if (newData[item] === undefined)
				newData[item] = null;
		}
		else if (Array.isArray(defaultData[item])) {
			if (newData[item] === undefined)
				newData[item] = defaultData[item];

			else
				fixData(defaultData[item], newData[item]);
		}
		else if (defaultData[item] instanceof Decimal) { // Convert to Decimal
			if (newData[item] === undefined)
				newData[item] = defaultData[item];

			else
				newData[item] = new Decimal(newData[item]);
		}
		else if ((!!defaultData[item]) && (typeof defaultData[item] === "object")) {
			if (newData[item] === undefined || (typeof defaultData[item] !== "object"))
				newData[item] = defaultData[item];

			else
				fixData(defaultData[item], newData[item]);
		}
		else {
			if (newData[item] === undefined)
				newData[item] = defaultData[item];
		}
	}
}

function load() {
    if (!localStorage.getItem("game-data_player")) return
    const data = JSON.parse(decodeURIComponent(atob(localStorage.getItem("game-data_player"))))
    
    if (!data) {
        player = getRawData()
        return;
    }

    player = Object.assign(getRawData(), data)
    fixSave()
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    console.log('Text copied to clipboard');
  } catch (err) {
    console.error('Failed to copy text: ', err);
  }
}


function exportData() {
    copyToClipboard(btoa(encodeURIComponent(JSON.stringify(player))))
    alert("Copied data to clipboard")
}

function importData() {
	let imported = prompt("Paste your save here");
	try {
		tempPlr = Object.assign(getRawData(), JSON.parse(decodeURIComponent(atob(imported))));
		player = tempPlr;
		fixSave();
		save();
		window.location.reload();
	} catch (e) {
		return;
	}
}

function hardReset() {
    let c1 = confirm("Are you sure you want to hard reset your game progress? This cannot be undone")
    if (c1) {
        let c2 = confirm("Are you REALLY sure?")
        if (c2) {
            loopRun = false
            forceHR()
        }
    }
}

function forceHR() {
	player = getRawData()
    localStorage.clear()
    location.reload()
}