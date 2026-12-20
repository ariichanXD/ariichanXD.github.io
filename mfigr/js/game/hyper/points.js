const HYPER = {
    gain(){
        let x = E(5).pow(player.points.add(1).log10().div(6e7).sub(1))

        if (hasHyperUpgrade(17)) x = x.mul(2)
        if (hasHyperUpgrade(18)) x = x.mul(3)
        if (hasHyperUpgrade(19)) x = x.mul(3)
        if (hasHyperUpgrade(20)) x = x.mul(3)

        return x
    },
    totalPtsEf(){
        let amo = player.hyper.total
        if (amo.gte(1e7)) amo = amo.div(1e7).root(4).mul(1e7)
        if (amo.gte(1e9)) amo = amo.log(2).add(1e9)
        let x = E(2).pow(amo)
        return x.min('e1.1e8')
    },
}