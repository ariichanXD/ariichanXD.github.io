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
        if (hasUpgrade(157)) x = x.mul(1.2)
        if (hasUpgrade(158)) x = x.mul(1.3)
        if (hasUpgrade(160)) x = x.mul(1.4)
        if (hasUpgrade(170)) x = x.mul(2)
        if (hasUpgrade(171)) x = x.mul(2)
        if (hasUpgrade(179)) x = x.mul(1.5)
        if (hasUpgrade(181)) x = x.mul(1.5)
        
        if (hasHyperUpgrade(8)) x = x.mul(1.2)
        if (hasHyperUpgrade(9)) x = x.mul(1.3)
        if (hasHyperUpgrade(10)) x = x.mul(1.4)
        if (hasHyperUpgrade(20)) x = x.mul(3)
        if (hasHyperUpgrade(22)) x = x.mul(5)

        return x
    },
    ef(){
        let powVal = E(1.3)

        if (hasUpgrade(93)) powVal = powVal.add(getUpgradeEffect(91))

        let x = powVal.pow(this.amount)

        if (this.amount.gte(1e7)) x = powVal.pow(this.amount.div(1e7).sqrt().mul(1e7))
        if (this.amount.gte(3.2e9)) x = x.div("e28866385").root(3).mul('e28866385')

        return x
    },
    update(){
        this.amount = this.gain()
    }
}