const SULEVELS = {
    amount: E(0),
    ef(){
        let form = E(100).pow(this.amount.pow(1.2))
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