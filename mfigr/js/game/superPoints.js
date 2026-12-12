const SUPOINTS = {
    amount: E(0),
    gain(){
        let x = player.points.add(1).log10()

        if (hasUpgrade(56)) x = x.mul(1.1)
        if (hasUpgrade(58)) x = x.mul(1.1)
        if (hasUpgrade(59)) x = x.mul(1.1)

        return x
    },
    ef(){
        let powVal = E(1.3)
        let x = powVal.pow(this.amount)

        return x
    },
    update(){
        this.amount = this.gain()
    }
}