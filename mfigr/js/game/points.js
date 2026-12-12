const PTS = {
    gain(){
        let x = hasUpgrade(1) ? E(1) : E(0)
        
        if (hasUpgrade(41)) x = x.add(7)

        if (hasUpgrade(2)) x = x.mul(2)
        if (hasUpgrade(3)) x = x.mul(2.5)
        if (hasUpgrade(4)) x = x.mul(2.3)
        if (hasUpgrade(5)) x = x.mul(2.4)
        if (hasUpgrade(6)) x = x.mul(2.8)
        if (hasUpgrade(7)) x = x.mul(2.1)
        if (hasUpgrade(8)) x = x.mul(3)
        if (hasUpgrade(9)) x = x.mul(2.9)
        if (hasUpgrade(10)) x = x.mul(getUpgradeEffect(10))
        if (hasUpgrade(11)) x = x.mul(2)
        if (hasUpgrade(12)) x = x.mul(getUpgradeEffect(12))
        if (hasUpgrade(13)) x = x.mul(3)
        if (hasUpgrade(14)) x = x.mul(2.3)
        if (hasUpgrade(15)) x = x.mul(2)
        if (hasUpgrade(16)) x = x.mul(2)
        if (hasUpgrade(17)) x = x.mul(3.1)
        if (hasUpgrade(18)) x = x.mul(3.5)
        if (hasUpgrade(19)) x = x.mul(3.4)
        if (hasUpgrade(20)) x = x.mul(5)
        if (hasUpgrade(21)) x = x.mul(2.5)
        if (hasUpgrade(22)) x = x.mul(3.5)
        if (hasUpgrade(23)) x = x.mul(4.5)
        if (hasUpgrade(24)) x = x.mul(4)
        if (hasUpgrade(25)) x = x.mul(3)
        if (hasUpgrade(26)) x = x.mul(3)
        if (hasUpgrade(27)) x = x.mul(2)
        if (hasUpgrade(28)) x = x.mul(2)
        if (hasUpgrade(29)) x = x.mul(3)
        if (hasUpgrade(30)) x = x.mul(getUpgradeEffect(30))
        if (hasUpgrade(32)) x = x.mul(5)
        if (hasUpgrade(33)) x = x.mul(4.4)
        if (hasUpgrade(36)) x = x.mul(4.3)
        if (hasUpgrade(38)) x = x.mul(getUpgradeEffect(38))
        if (hasUpgrade(39)) x = x.mul(4.8)
        if (hasUpgrade(40)) x = x.mul(7)
        if (hasUpgrade(43)) x = x.mul(5)
        if (hasUpgrade(44)) x = x.mul(15)
        if (hasUpgrade(48)) x = x.mul(16)
        if (hasUpgrade(54)) x = x.mul(10)
        if (hasUpgrade(55)) x = x.mul(100)
        if (hasUpgrade(60)) x = x.mul(75)

        x = x.mul(LEVELS.lvlEf())
        if (hasUpgrade(53)) x = x.mul(SUPOINTS.ef())
        
        return x
    },
    update(){
        player.points = player.points.add(this.gain().mul(diff))
    }
}