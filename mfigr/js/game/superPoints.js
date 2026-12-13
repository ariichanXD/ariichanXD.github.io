const SUPOINTS = {
    amount: E(0),
    gain(){
        let x = player.points.add(1).log10()

        if (hasUpgrade(56)) x = x.mul(1.1)
        if (hasUpgrade(58)) x = x.mul(1.1)
        if (hasUpgrade(59)) x = x.mul(1.1)
        if (hasUpgrade(64)) x = x.mul(1.1)
        if (hasUpgrade(69)) x = x.mul(1.1)
        if (hasUpgrade(74)) x = x.mul(1.2)
        if (hasUpgrade(84)) x = x.mul(1.5)
        if (hasUpgrade(94)) x = x.mul(1.1)
        if (hasUpgrade(114)) x = x.mul(1.1)
        if (hasUpgrade(125)) x = x.mul(1.05)

        return x
    },
    ef(){
        let powVal = E(1.3)

        if (hasUpgrade(93)) powVal = powVal.add(getUpgradeEffect(91))

        let x = powVal.pow(this.amount)

        return x
    },
    update(){
        this.amount = this.gain()
    }
}