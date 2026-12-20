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
        if (hasUpgrade(62)) x = x.mul(123)
        if (hasUpgrade(63)) x = x.mul(getUpgradeEffect(12))
        if (hasUpgrade(67)) x = x.mul(67)
        if (hasUpgrade(68)) x = x.mul(670)
        if (hasUpgrade(70)) x = x.mul(getUpgradeEffect(70))
        if (hasUpgrade(73)) x = x.mul(500)
        if (hasUpgrade(76)) x = x.mul(getUpgradeEffect(75))
        if (hasUpgrade(77)) x = x.mul(getUpgradeEffect(75))
        if (hasUpgrade(80)) x = x.mul(543)
        if (hasUpgrade(88)) x = x.mul(1e3)
        if (hasUpgrade(89)) x = x.mul(1e4)
        if (hasUpgrade(90)) x = x.mul(1e5)
        if (hasUpgrade(92)) x = x.mul(1e6)
        if (hasUpgrade(95)) x = x.mul(5e5)
        if (hasUpgrade(99)) x = x.mul(6.66e9)
        if (hasUpgrade(102)) x = x.mul(1e3)
        if (hasUpgrade(103)) x = x.mul(1e7)
        if (hasUpgrade(111)) x = x.mul(1.11e5)
        if (hasUpgrade(112)) x = x.mul(1e11)
        if (hasUpgrade(113)) x = x.mul(1e12)
        if (hasUpgrade(115)) x = x.mul(1e33)
        if (hasUpgrade(124)) x = x.mul(getUpgradeEffect(124))
        if (hasUpgrade(137)) x = x.mul(getUpgradeEffect(137))
        if (hasUpgrade(139)) x = x.mul(1e35)
        if (hasUpgrade(140)) x = x.mul(1e40)
        if (hasUpgrade(161)) x = x.mul(1e70)
        if (hasUpgrade(167)) x = x.mul('1e1000')
        if (hasUpgrade(168)) x = x.mul('1e1000')
        if (hasUpgrade(175)) x = x.mul(1e4)
        if (hasUpgrade(182)) x = x.mul('e5e5')
        
        if (hasHyperUpgrade(1)) x = x.mul(10)
        if (hasHyperUpgrade(2)) x = x.mul(1e3)
        if (hasHyperUpgrade(3)) x = x.mul(1e4)
        
        if (!hasUpgrade(182)) x = x.mul(SULEVELS.ef())

        if (hasUpgrade(100)) x = x.pow(1.11)
        if (hasUpgrade(116)) x = x.pow(1.01)
        if (hasUpgrade(130)) x = x.pow(1.01)
        if (hasUpgrade(133)) x = x.pow(1.01)
        if (hasUpgrade(134)) x = x.pow(1.02)
        if (hasUpgrade(135)) x = x.pow(1.04)
        if (hasUpgrade(153)) x = x.pow(1.05)
        if (hasUpgrade(156)) x = x.pow(1.08)
        if (hasUpgrade(159)) x = x.pow(1.01)
        if (hasUpgrade(165)) x = x.pow(1.1)
        if (hasUpgrade(166)) x = x.pow(1.1)
        if (hasUpgrade(172)) x = x.pow(1.1)
        if (hasUpgrade(178)) x = x.pow(1.1)
        if (hasUpgrade(183)) x = x.pow(1.3)
        if (hasUpgrade(189)) x = x.pow(1.03)

        if (hasHyperUpgrade(6)) x = x.pow(1.01)
        if (hasHyperUpgrade(11)) x = x.pow(1.04)
        if (hasHyperUpgrade(12)) x = x.pow(1.2)
        if (hasHyperUpgrade(13)) x = x.pow(1.1)
        if (hasHyperUpgrade(14)) x = x.pow(1.2)
        if (hasHyperUpgrade(19)) x = x.pow(1.1)

        return x
    },
    lvlEf(){
        let x = this.level

        if (hasHyperUpgrade(16)) x = x.mul(2)

        let powVal = E(1.5)

        if (hasUpgrade(50)) powVal = powVal.add(0.1)
        if (hasUpgrade(78)) powVal = powVal.add(0.1)
        if (hasUpgrade(91)) powVal = powVal.add(getUpgradeEffect(91))
        if (hasUpgrade(141)) powVal = powVal.add(0.2)
        if (hasUpgrade(142)) powVal = powVal.add(0.2)
        if (hasUpgrade(143)) powVal = powVal.add(0.5)
        if (hasUpgrade(144)) powVal = powVal.add(0.5)
        if (hasUpgrade(145)) powVal = powVal.add(0.5)
        if (hasUpgrade(146)) powVal = powVal.add(1.5)
        if (hasUpgrade(147)) powVal = powVal.add(4.5)

        let form = powVal.pow(x)

        if (hasUpgrade(150)) form = form.pow(2)

        return form
    },
    lvlForm(){
        let powVal = E(2)

        if (hasUpgrade(79)) powVal = powVal.sub(0.1)

        let form = player.lvlXp.div(10).log(powVal).add(1)
        return form.max(0).floor()
    },
    nextLvlReq(){
        let powVal = E(2)

        if (hasUpgrade(79)) powVal = powVal.sub(0.1)

        let form = powVal.pow(this.level).mul(10)
        return form
    },

    update(){
        player.lvlXp = player.lvlXp.add(this.xpGain().mul(diff))
        this.level = this.lvlForm()
    },
}