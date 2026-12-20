const SULEVELS = {
    amount: E(0),
    ef(){
        let form = E(100).pow(this.amount.pow(1.2))

        if (this.amount.gte(171)) {
            form = E(100).pow(this.amount.sub(171).pow(1.1)).mul('1e950')
        }
        if (this.amount.gte(3e4) && !hasUpgrade(186)) {
            form = E(10).pow(this.amount.sub(3e4).pow(1.1)).mul('e168111')
        }
        if (!hasUpgrade(182)) form = form.min('e5e5')
        return form
    },
    lvlForm(){
        let form = player.lvlXp.log10().div(12).sub(10).add(1)
        return form.max(0).floor()
    },
    nextLvlReq(){
        let form = E(1e120).pow(this.amount.div(10).add(1))
        return form
    },

    update(){
        this.amount = hasUpgrade(100) ? this.lvlForm() : E(0)
    },
}