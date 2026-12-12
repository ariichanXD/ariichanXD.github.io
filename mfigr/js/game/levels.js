const LEVELS = {
    level: E(0),
    xpGain(){
        let x = hasUpgrade(25) ? E(1) : E(0)

        if (hasUpgrade(41)) x = x.add(7)

        if (hasUpgrade(28)) x = x.mul(2)
        if (hasUpgrade(29)) x = x.mul(3)
        if (hasUpgrade(30)) x = x.mul(3)
        if (hasUpgrade(31)) x = x.mul(2.5)
        if (hasUpgrade(34)) x = x.mul(4.4)
        if (hasUpgrade(35)) x = x.mul(6)
        if (hasUpgrade(36)) x = x.mul(4.3)
        if (hasUpgrade(37)) x = x.mul(getUpgradeEffect(37))
        if (hasUpgrade(40)) x = x.mul(7)
        if (hasUpgrade(43)) x = x.mul(5)
        if (hasUpgrade(45)) x = x.mul(15)
        if (hasUpgrade(46)) x = x.mul(getUpgradeEffect(46))
        if (hasUpgrade(47)) x = x.mul(14)
        if (hasUpgrade(49)) x = x.mul(getUpgradeEffect(49))
        if (hasUpgrade(50)) x = x.mul(50)
        if (hasUpgrade(55)) x = x.mul(100)
        if (hasUpgrade(57)) x = x.mul(getUpgradeEffect(57))
        
        return x
    },
    lvlEf(){
        let x = this.level
        let powVal = E(1.5)

        if (hasUpgrade(50)) powVal = powVal.add(0.1)

        let form = powVal.pow(x)
        return form
    },
    lvlForm(){
        let form = player.lvlXp.div(10).log(2).add(1)
        return form.max(0).floor()
    },
    nextLvlReq(){
        let form = E(2).pow(this.level).mul(10)
        return form
    },

    update(){
        player.lvlXp = player.lvlXp.add(this.xpGain().mul(diff))
        this.level = this.lvlForm()
    },
}