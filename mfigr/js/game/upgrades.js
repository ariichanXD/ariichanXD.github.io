function getUpgTemp(){
    return {
        1: {
            desc: `Generate Points at the rate of 1/sec`,
            req: E(0),
            reqDesc: `0 Points`,
            cur(){return player.points},
        },
        2: {
            desc: `x2 Points`,
            req: E(10),
            reqDesc: `${F(E(10))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        3: {
            desc: `x2.5 Points`,
            req: E(15),
            reqDesc: `${F(E(15))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        4: {
            desc: `x2.3 Points`,
            req: E(50),
            reqDesc: `${F(E(50))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        5: {
            desc: `x2.4 Points`,
            req: E(120),
            reqDesc: `${F(E(120))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        6: {
            desc: `x2.8 Points`,
            req: E(300),
            reqDesc: `${F(E(300))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        7: {
            desc: `x2.1 Points`,
            req: E(560),
            reqDesc: `${F(E(560))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        8: {
            desc: `x3 Points`,
            req: E(1250),
            reqDesc: `${F(E(1250))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        9: {
            desc: `x2.9 Points`,
            req: E(3500),
            reqDesc: `${F(E(3500))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        10: {
            effect(){
                let powVal = E(0.15)
                if (hasUpgrade(81)) powVal = powVal.add(0.02)
                if (hasUpgrade(82)) powVal = powVal.add(0.01)
                return player.points.add(1).pow(powVal)
            },
            desc: `Points get boosted based on Points (x{E})`,
            req: E(2e4),
            reqDesc: `${F(E(2e4))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        11: {
            desc: `x2 Points`,
            req: E(1e5),
            reqDesc: `${F(E(1e5))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        12: {
            effect(){
                let powVal = E(1.1)
                if (hasUpgrade(31)) powVal = powVal.add(0.1)
                if (hasUpgrade(106)) powVal = powVal.add(0.2)
                if (hasUpgrade(148)) powVal = powVal.add(0.6)
                return powVal.pow(player.upgradeCount)
            },
            desc: `Points get boosted based on current upgrade count (x{E})`,
            req: E(2e5),
            reqDesc: `${F(E(2e5))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        13: {
            desc: `x3 Points`,
            req: E(5e5),
            reqDesc: `${F(E(5e5))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        14: {
            desc: `x2.3 Points`,
            req: E(2e6),
            reqDesc: `${F(E(2e6))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        15: {
            desc: `x2 Points`,
            req: E(5e6),
            reqDesc: `${F(E(5e6))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        16: {
            desc: `x2 Points`,
            req: E(1e7),
            reqDesc: `${F(E(1e7))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        17: {
            desc: `x3.1 Points`,
            req: E(4e7),
            reqDesc: `${F(E(4e7))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        18: {
            desc: `x3.5 Points`,
            req: E(2e8),
            reqDesc: `${F(E(2e8))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        19: {
            desc: `x3.4 Points`,
            req: E(1e9),
            reqDesc: `${F(E(1e9))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        20: {
            desc: `x5 Points`,
            req: E(1e10),
            reqDesc: `${F(E(1e10))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        21: {
            desc: `x2.5 Points`,
            req: E(2.5e10),
            reqDesc: `${F(E(2.5e10))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        22: {
            desc: `x3.5 Points`,
            req: E(1e11),
            reqDesc: `${F(E(1e11))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        23: {
            desc: `x4.5 Points`,
            req: E(5e11),
            reqDesc: `${F(E(5e11))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        24: {
            desc: `x4 Points`,
            req: E(3e12),
            reqDesc: `${F(E(3e12))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        25: {
            desc: `Unlock Levels. x3 Points`,
            req: E(5e12),
            reqDesc: `${F(E(5e12))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        26: {
            desc: `x3 Points`,
            req: E(1.5e14),
            reqDesc: `${F(E(1.5e14))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        27: {
            desc: `x2 Points`,
            req: E(5e14),
            reqDesc: `${F(E(5e14))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        28: {
            desc: `x2 Points and XP`,
            req: E(2e15),
            reqDesc: `${F(E(2e15))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        29: {
            desc: `x3 Points and XP`,
            req: E(1e16),
            reqDesc: `${F(E(1e16))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        30: {
            effect(){
                let powVal = E(0.07)
                if (hasUpgrade(42)) powVal = powVal.add(0.02)
                return player.points.add(1).pow(powVal)
            },
            desc: `Points get boosted based on Points (x{E}). x3 XP`,
            req: E(1e17),
            reqDesc: `${F(E(1e17))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        31: {
            desc: `12th Upgrade is improved. x2.5 XP`,
            req: E(5e18),
            reqDesc: `${F(E(5e18))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        32: {
            desc: `x5 Points`,
            req: E(3e20),
            reqDesc: `${F(E(3e20))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        33: {
            desc: `x4.4 Points`,
            req: E(5e21),
            reqDesc: `${F(E(5e21))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        34: {
            desc: `x4.4 XP`,
            req: E(2e22),
            reqDesc: `${F(E(2e22))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        35: {
            desc: `x6 XP`,
            req: E(1e23),
            reqDesc: `${F(E(1e23))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        36: {
            desc: `x4.3 Points and XP`,
            req: E(3e23),
            reqDesc: `${F(E(3e23))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        37: {
            effect(){
                if (hasUpgrade(107)) {
                    let expVal = E(1.1)
                    let form = expVal.pow(LEVELS.level)
                    if (form.gte('e6750')) form = form.div('e6750').sqrt().mul('e6750')
                    if (form.gte('e12000') && !hasHyperUpgrade(21)) form = form.div('e12000').root(5).mul('e12000')
                    return form
                }
                return LEVELS.level.add(1)
            },
            desc: `XP get boosted based on Levels (x{E})`,
            req: E(4e24),
            reqDesc: `${F(E(4e24))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        38: {
            effect(){
                let form = player.lvlXp.add(1).log10().add(1)
                if (hasUpgrade(51)) form = form.pow(2)
                if (hasUpgrade(121)) form = form.pow(30)
                if (hasUpgrade(122)) form = form.pow(3)
                return form
            },
            desc: `Points get boosted based on XP (x{E})`,
            req: E(4e26),
            reqDesc: `${F(E(4e26))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        39: {
            desc: `x4.8 Points`,
            req: E(5e27),
            reqDesc: `${F(E(5e27))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        40: {
            desc: `x7 Points and XP`,
            req: E(5e28),
            reqDesc: `${F(E(5e28))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        41: {
            desc: `+7 Point and XP bases`,
            req: E(1e30),
            reqDesc: `${F(E(1e30))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        42: {
            desc: `30th Upgrade is improved`,
            req: E(8e31),
            reqDesc: `${F(E(8e31))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        43: {
            desc: `x5 Points and XP`,
            req: E(1e33),
            reqDesc: `${F(E(1e33))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        44: {
            desc: `x15 Points`,
            req: E(1e35),
            reqDesc: `${F(E(1e35))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        45: {
            desc: `x15 XP`,
            req: E(1e37),
            reqDesc: `${F(E(1e37))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        46: {
            effect(){
                let form = LEVELS.level.add(1).pow(0.7)
                if (hasUpgrade(52)) form = form.pow(2)
                return form
            },
            desc: `XP get boosted based on Levels again (x{E})`,
            req: E(1e38),
            reqDesc: `${F(E(1e38))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        47: {
            desc: `x14 XP`,
            req: E(1e39),
            reqDesc: `${F(E(1e39))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        48: {
            desc: `x16 Points`,
            req: E(1e40),
            reqDesc: `${F(E(1e40))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        49: {
            effect(){
                let logVal = 10
                if (hasUpgrade(105)) logVal -= 8.9
                let form = player.points.add(1).log(logVal).add(1)
                if (hasUpgrade(71)) form = form.pow(getUpgradeEffect(71))
                return form.min('e1e4')
            },
            desc: `XP get boosted based on Points (x{E})`,
            req: E(1e42),
            reqDesc: `${F(E(1e42))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        50: {
            desc: `x50 XP. Improve Level's effect`,
            req: E(2e43),
            reqDesc: `${F(E(2e43))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        51: {
            desc: `Square 38th Upgrade effect`,
            req: E(3.4e46),
            reqDesc: `${F(E(3.4e46))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        52: {
            desc: `Square 46th Upgrade effect`,
            req: E(1e49),
            reqDesc: `${F(E(1e49))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        53: {
            desc: `Unlock Super-Points`,
            req: E(1e50),
            reqDesc: `${F(E(1e50))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        54: {
            desc: `x10 Points`,
            req: E(1e60),
            reqDesc: `${F(E(1e60))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        55: {
            desc: `x100 XP and Points`,
            req: E(1e62),
            reqDesc: `${F(E(1e62))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        56: {
            desc: `x1.1 Super-Points`,
            req: E(1e66),
            reqDesc: `${F(E(1e66))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        57: {
            effect(){
                let form = SUPOINTS.amount.add(1)
                if (hasUpgrade(83)) form = form.pow(2)
                if (hasUpgrade(117)) form = form.pow(3)
                if (hasUpgrade(118)) form = form.pow(3)
                if (hasUpgrade(126)) form = form.pow(1.3)
                return form
            },
            desc: `XP get boosted based on Super-Points (x{E})`,
            req: E(1e68),
            reqDesc: `${F(E(1e68))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        58: {
            desc: `x1.1 Super-Points`,
            req: E(1e69),
            reqDesc: `${F(E(1e69))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        59: {
            desc: `x1.1 Super-Points`,
            req: E(1e72),
            reqDesc: `${F(E(1e72))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        60: {
            desc: `x75 Points`,
            req: E(1e74),
            reqDesc: `${F(E(1e74))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        61: {
            desc: `x45 Points`,
            req: E(1e76),
            reqDesc: `${F(E(1e76))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        62: {
            desc: `x123 XP`,
            req: E(1e80),
            reqDesc: `${F(E(1e80))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        63: {
            desc: `12th Upgrade also boost XP`,
            req: E(1e82),
            reqDesc: `${F(E(1e82))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        64: {
            desc: `x1.1 Super-Points and x100 Points`,
            req: E(1e88),
            reqDesc: `${F(E(1e88))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        65: {
            desc: `x95 Points`,
            req: E(1e95),
            reqDesc: `${F(E(1e95))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        66: {
            desc: `x30 Points`,
            req: E(1e98),
            reqDesc: `${F(E(1e98))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        67: {
            desc: `x67 XP`,
            req: E(3e101),
            reqDesc: `${F(E(3e101))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        68: {
            desc: `x670 XP`,
            req: E(1e103),
            reqDesc: `${F(E(1e103))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        69: {
            desc: `x1.1 Super-Points`,
            req: E(1e107),
            reqDesc: `${F(E(1e107))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        70: {
            effect(){
                let form = player.lvlXp.add(1).pow(0.1)
                return hasUpgrade(185) ? form : form.min('e2570')
            },
            desc: `XP is boosted based on XP (x{E})`,
            req: E(1.11e111),
            reqDesc: `${F(E(1.11e111))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        71: {
            effect(){return SUPOINTS.amount.add(1).log10().add(1)},
            desc: `49th Upgrade's effect is raised based on Super-Points (^{E})`,
            req: E(1e116),
            reqDesc: `${F(E(1e116))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        72: {
            desc: `x1,230 Points`,
            req: E(1e123),
            reqDesc: `${F(E(1e123))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        73: {
            desc: `x500 XP and Points`,
            req: E(1e128),
            reqDesc: `${F(E(1e128))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        74: {
            desc: `x1.2 Super-Points`,
            req: E(1e137),
            reqDesc: `${F(E(1e137))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        75: {
            effect(){
                let form = SUPOINTS.amount.add(1)
                if (hasUpgrade(149)) form = form.pow(20)
                return form
            },
            desc: `Points are boosted based on Super-Points (x{E})`,
            req: E(1e147),
            reqDesc: `${F(E(1e147))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        76: {
            desc: `Previous upgrade also boost XP`,
            req: E(1e153),
            reqDesc: `${F(E(1e153))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        77: {
            desc: `75th Upgrade also boost XP again`,
            req: E(1e156),
            reqDesc: `${F(E(1e156))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        78: {
            desc: `Improve Level's effect`,
            req: E(1e160),
            reqDesc: `${F(E(1e160))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        79: {
            desc: `Levels are easier to get now`,
            req: E(1e171),
            reqDesc: `${F(E(1e171))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        80: {
            desc: `x543 XP`,
            req: E(7e177),
            reqDesc: `${F(E(7e177))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        81: {
            desc: `10th Upgrade is improved`,
            req: E(1e182),
            reqDesc: `${F(E(1e182))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        82: {
            desc: `10th Upgrade is improved again`,
            req: E(5e190),
            reqDesc: `${F(E(5e190))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        83: {
            desc: `57th Upgrade's effect is squared`,
            req: E(1e195),
            reqDesc: `${F(E(1e195))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        84: {
            desc: `x1.5 Super-Points`,
            req: E(1e200),
            reqDesc: `${F(E(1e200))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        85: {
            desc: `x1,000 Points`,
            req: E(1e260),
            reqDesc: `${F(E(1e260))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        86: {
            desc: `x1,000 Points`,
            req: E(1e269),
            reqDesc: `${F(E(1e269))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        87: {
            desc: `x1,000 Points`,
            req: E(1e278),
            reqDesc: `${F(E(1e278))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        88: {
            desc: `x1,000 XP`,
            req: E(1e286),
            reqDesc: `${F(E(1e286))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        89: {
            desc: `x10,000 XP`,
            req: E(1e293),
            reqDesc: `${F(E(1e293))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        90: {
            desc: `x100,000 XP`,
            req: E(1e303),
            reqDesc: `${F(E(1e303))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        91: {
            effect(){return SUPOINTS.amount.div(20000).min(0.15)},
            desc: `Level's effect base is boosted based on Super-Points (+{E})`,
            req: E('1e316'),
            reqDesc: `${F(E('1e316'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        92: {
            desc: `x1,000,000 XP`,
            req: E('1e327'),
            reqDesc: `${F(E('1e327'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        93: {
            desc: `91st Upgrade applies to Super-Point effect base`,
            req: E('1e343'),
            reqDesc: `${F(E('1e343'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        94: {
            desc: `x1.1 Super-Points`,
            req: E('1e400'),
            reqDesc: `${F(E('1e400'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        95: {
            desc: `x500,000 XP`,
            req: E('1e494'),
            reqDesc: `${F(E('1e494'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        96: {
            desc: `x500,000 Points`,
            req: E('1e528'),
            reqDesc: `${F(E('1e528'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        97: {
            desc: `x5,000,000 Points`,
            req: E('1e565'),
            reqDesc: `${F(E('1e565'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        98: {
            desc: `x50,000,000 Points`,
            req: E('1e608'),
            reqDesc: `${F(E('1e608'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        99: {
            desc: `x6.66B Points and XP`,
            req: E('6.66e666'),
            reqDesc: `${F(E('6.66e666'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        100: {
            desc: `Unlock Super-Levels. ^1.11 XP`,
            req: E('1e855'),
            reqDesc: `${F(E('1e855'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        101: {
            desc: `^1.01 Points`,
            req: E('1e1000'),
            reqDesc: `${F(E('1e1000'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        102: {
            desc: `x1,000 XP`,
            req: E('1e1053'),
            reqDesc: `${F(E('1e1053'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        103: {
            desc: `x10,000,000 Points and XP`,
            req: E('1e1100'),
            reqDesc: `${F(E('1e1100'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        104: {
            desc: `x1B Points`,
            req: E('1e1210'),
            reqDesc: `${F(E('1e1210'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        105: {
            desc: `49th Upgrade is improved`,
            req: E('1e1250'),
            reqDesc: `${F(E('1e1250'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        106: {
            desc: `12th Upgrade is improved`,
            req: E('1e1333'),
            reqDesc: `${F(E('1e1333'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        107: {
            desc: `37th Upgrade has different formula`,
            req: E('1e1444'),
            reqDesc: `${F(E('1e1444'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        108: {
            desc: `x1T Points`,
            req: E('1e1888'),
            reqDesc: `${F(E('1e1888'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        109: {
            desc: `x1Qd Points`,
            req: E('1e1955'),
            reqDesc: `${F(E('1e1955'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        110: {
            desc: `x1e33 Points`,
            req: E('1e2030'),
            reqDesc: `${F(E('1e2030'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        111: {
            desc: `x111,000 XP and Points`,
            req: E('1e2195'),
            reqDesc: `${F(E('1e2195'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        112: {
            desc: `x100B XP`,
            req: E('1e2350'),
            reqDesc: `${F(E('1e2350'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        113: {
            desc: `x1T XP`,
            req: E('1e2585'),
            reqDesc: `${F(E('1e2585'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        114: {
            desc: `x1.1 Super-Points`,
            req: E('1e2833'),
            reqDesc: `${F(E('1e2833'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        115: {
            desc: `x1e33 XP`,
            req: E('1e3875'),
            reqDesc: `${F(E('1e3875'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        116: {
            desc: `^1.01 Points and XP`,
            req: E('e5000'),
            reqDesc: `${F(E('e5000'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        117: {
            desc: `57th Upgrade is cubed`,
            req: E('e5500'),
            reqDesc: `${F(E('e5500'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        118: {
            desc: `57th Upgrade is cubed again`,
            req: E('e6275'),
            reqDesc: `${F(E('e6275'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        119: {
            desc: `x1e100 Points`,
            req: E('e8950'),
            reqDesc: `${F(E('e8950'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        120: {
            desc: `x1e70 Points`,
            req: E('e9660'),
            reqDesc: `${F(E('e9660'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        121: {
            desc: `38th Upgrade is improved`,
            req: E('e10250'),
            reqDesc: `${F(E('e10250'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        122: {
            desc: `38th Upgrade is improved`,
            req: E('e11555'),
            reqDesc: `${F(E('e11555'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        123: {
            effect(){return SUPOINTS.amount.pow(SULEVELS.amount)},
            desc: `Super-Points and Super-Levels boost Points (x{E})`,
            req: E('e14140'),
            reqDesc: `${F(E('e14140'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        124: {
            effect(){
                let form = getUpgradeEffect(123).pow(0.01)
                if (hasUpgrade(180)) {
                    return hasUpgrade(184) ? form : form.min('e10000')
                }
                return getUpgradeEffect(123).pow(0.1).min('e1750')
            },
            desc: `Previous upgrade applies to XP with ^0.1 nerf (x{E})`,
            req: E('e16440'),
            reqDesc: `${F(E('e16440'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        125: {
            desc: `x1.05 Super-Points`,
            req: E('e20150'),
            reqDesc: `${F(E('e20150'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        126: {
            desc: `^1.3 57th Upgrade's effect`,
            req: E('e25970'),
            reqDesc: `${F(E('e25970'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        127: {
            desc: `^1.01 Points`,
            req: E('e31500'),
            reqDesc: `${F(E('e31500'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        128: {
            desc: `^1.01 Points`,
            req: E('e35000'),
            reqDesc: `${F(E('e35000'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        129: {
            desc: `^1.02 Points`,
            req: E('e39360'),
            reqDesc: `${F(E('e39360'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        130: {
            desc: `^1.01 XP`,
            req: E('e51200'),
            reqDesc: `${F(E('e51200'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        131: {
            desc: `^1.01 Points`,
            req: E('e62700'),
            reqDesc: `${F(E('e62700'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        132: {
            desc: `^1.03 Points`,
            req: E('e71600'),
            reqDesc: `${F(E('e71600'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        133: {
            desc: `^1.01 XP`,
            req: E('e120000'),
            reqDesc: `${F(E('e120000'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        134: {
            desc: `^1.02 XP`,
            req: E('e123123'),
            reqDesc: `${F(E('e123123'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        135: {
            desc: `^1.04 XP`,
            req: E('e128150'),
            reqDesc: `${F(E('e128150'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        136: {
            effect(){
                let powVal = E(0.0074)
                return player.points.add(1).pow(powVal)
            },
            desc: `Points get boosted based on Points (x{E})`,
            req: E('e140500'),
            reqDesc: `${F(E('e140500'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        137: {
            effect(){
                let powVal = E(0.01)
                let form = player.lvlXp.add(1).pow(powVal)
                return hasHyperUpgrade(23) ? form : form.min('e5000')
            },
            desc: `XP get boosted based on XP (x{E})`,
            req: E('e172850'),
            reqDesc: `${F(E('e172850'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        138: {
            desc: `x1.79e308 Points`,
            req: E('e179000'),
            reqDesc: `${F(E('e179000'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        139: {
            desc: `x1e35 XP`,
            req: E('e188300'),
            reqDesc: `${F(E('e188300'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        140: {
            desc: `x1e40 XP`,
            req: E('e196300'),
            reqDesc: `${F(E('e196300'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        141: {
            desc: `Improve Level's effect`,
            req: E('e205300'),
            reqDesc: `${F(E('e205300'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        142: {
            desc: `Improve Level's effect`,
            req: E('e221000'),
            reqDesc: `${F(E('e221000'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        143: {
            desc: `Improve Level's effect`,
            req: E('e235000'),
            reqDesc: `${F(E('e235000'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        144: {
            desc: `Improve Level's effect`,
            req: E('e265700'),
            reqDesc: `${F(E('e265700'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        145: {
            desc: `Improve Level's effect`,
            req: E('e291250'),
            reqDesc: `${F(E('e291250'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        146: {
            desc: `Improve Level's effect`,
            req: E('e313313'),
            reqDesc: `${F(E('e313313'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        147: {
            desc: `Improve Level's effect`,
            req: E('e365365'),
            reqDesc: `${F(E('e365365'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        148: {
            desc: `12th Upgrade is improved`,
            req: E('e460600'),
            reqDesc: `${F(E('e460600'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        149: {
            desc: `75th Upgrade is improved`,
            req: E('e475000'),
            reqDesc: `${F(E('e475000'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        150: {
            desc: `Improve Level's effect...`,
            req: E('e634100'),
            reqDesc: `${F(E('e634100'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        151: {
            effect(){
                let form = SULEVELS.ef()
                if (hasUpgrade(154)) form = form.pow(2)
                if (hasUpgrade(155)) form = form.pow(3)
                return form
            },
            desc: `Super-Level's effect boost Points again (x{E})`,
            req: E('e1.145e6'),
            reqDesc: `${F(E('e1.145e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        152: {
            desc: `^1.01 Points`,
            req: E('e1.2e6'),
            reqDesc: `${F(E('e1.2e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        153: {
            desc: `^1.05 XP`,
            req: E('e1.66e6'),
            reqDesc: `${F(E('e1.66e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        154: {
            desc: `151st Upgrade is squared`,
            req: E('e2.113e6'),
            reqDesc: `${F(E('e2.113e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        155: {
            desc: `151st Upgrade is cubed`,
            req: E('e2.207e6'),
            reqDesc: `${F(E('e2.207e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        156: {
            desc: `^1.08 XP`,
            req: E('e2.575e6'),
            reqDesc: `${F(E('e2.575e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        157: {
            desc: `x1.2 Super-Points`,
            req: E('e2.88e6'),
            reqDesc: `${F(E('e2.88e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        158: {
            desc: `x1.3 Super-Points`,
            req: E('e3.4e6'),
            reqDesc: `${F(E('e3.4e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        159: {
            desc: `^1.01 XP`,
            req: E('e4.33e6'),
            reqDesc: `${F(E('e4.33e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        160: {
            desc: `x1.4 Super-Points`,
            req: E('e4.428e6'),
            reqDesc: `${F(E('e4.428e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        161: {
            desc: `x1e70 XP`,
            req: E('e6.0835e6'),
            reqDesc: `${F(E('e6.0835e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        162: {
            desc: `x1e30,000 Points`,
            req: E('e6.275e6'),
            reqDesc: `${F(E('e6.275e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        163: {
            desc: `x1e50,000 Points`,
            req: E('e6.38e6'),
            reqDesc: `${F(E('e6.38e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        164: {
            desc: `^1.02 Points`,
            req: E('e6.53e6'),
            reqDesc: `${F(E('e6.53e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        165: {
            desc: `^1.1 XP`,
            req: E('e6.89e6'),
            reqDesc: `${F(E('e6.89e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        166: {
            desc: `^1.1 XP`,
            req: E('e7.515e6'),
            reqDesc: `${F(E('e7.515e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        167: {
            desc: `x1e1,000 XP`,
            req: E('e8.545e6'),
            reqDesc: `${F(E('e8.545e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        168: {
            desc: `x1e1,000 XP`,
            req: E('e9.009e6'),
            reqDesc: `${F(E('e9.009e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        169: {
            desc: `^1.03 Points`,
            req: E('e9.525e6'),
            reqDesc: `${F(E('e9.525e6'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        170: {
            desc: `x2 Super-Points`,
            req: E('e1.0233e7'),
            reqDesc: `${F(E('e1.0233e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        171: {
            desc: `x2 Super-Points`,
            req: E('e1.6767e7'),
            reqDesc: `${F(E('e1.6767e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        172: {
            desc: `^1.1 XP`,
            req: E('e2.956e7'),
            reqDesc: `${F(E('e2.956e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        173: {
            desc: `^1.04 Points`,
            req: E('e3.7475e7'),
            reqDesc: `${F(E('e3.7475e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        174: {
            desc: `^1.13 Points`,
            req: E('e4.142e7'),
            reqDesc: `${F(E('e4.142e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        175: {
            desc: `Unlock "Hyper" section. ^1.0135 Points and x10,000 XP`,
            req: E('e5.771e7'),
            reqDesc: `${F(E('e5.771e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        176: {
            desc: `^1.01 Points`,
            req: E('e7.5e7'),
            reqDesc: `${F(E('e7.5e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        177: {
            desc: `^1.02 Points`,
            req: E('e8.5339e7'),
            reqDesc: `${F(E('e8.5339e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        178: {
            desc: `^1.1 XP`,
            req: E('e9.6144e7'),
            reqDesc: `${F(E('e9.6144e7'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        179: {
            desc: `x1.5 Super-Points`,
            req: E('e1.0724e8'),
            reqDesc: `${F(E('e1.0724e8'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        180: {
            desc: `Delay the hardcap from 124th Upgrade but reduce the rate to ^0.01`,
            req: E('e1.18037e8'),
            reqDesc: `${F(E('e1.18037e8'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        181: {
            desc: `x1.5 Super-Points`,
            req: E('e1.19422e8'),
            reqDesc: `${F(E('e1.19422e8'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        182: {
            desc: `x1e500,000 XP and uncap Super-Level's effect, but will only boost Point gain`,
            req: E('e2e8'),
            reqDesc: `${F(E('e2e8'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        183: {
            desc: `^1.3 XP gain`,
            req: E('e2.40874e8'),
            reqDesc: `${F(E('e2.40874e8'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        184: {
            desc: `Remove the hardcap from 124th Upgrade`,
            req: E('e2.834515e8'),
            reqDesc: `${F(E('e2.834515e8'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        185: {
            desc: `Remove the hardcap from 70th Upgrade`,
            req: E('e2.8709528e8'),
            reqDesc: `${F(E('e2.8709528e8'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        186: {
            desc: `Remove one of softcaps from Super-Level's effect`,
            req: E('e2.016e9'),
            reqDesc: `${F(E('e2.016e9'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        187: {
            desc: `^1.05 Points`,
            req: E('e4.605e9'),
            reqDesc: `${F(E('e4.605e9'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        188: {
            desc: `^1.1 Points`,
            req: E('e5.14e9'),
            reqDesc: `${F(E('e5.14e9'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        189: {
            desc: `^1.03 XP`,
            req: E('e6.517e9'),
            reqDesc: `${F(E('e6.517e9'))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
    }
}

var amtLogs = 0

function getUpgradeInfo(id=player.upgradeCount) {
    return UPGS.upgrades[id+1]
}

function updateUpgraderUI(){
    let info = getUpgradeInfo()
    if (info != null) {
        document.getElementById("upgrader").innerHTML = `<b>[#${player.upgradeCount+1}]</b> ${info.desc.replace(/\s*\([^)]*\)/g, "")} - <b>${info.reqDesc}</b>`
    } else {
        document.getElementById("upgrader").innerHTML = `Maxed Upgrades`
    }

    if (amtLogs >= 1) {
        for (i=amtLogs;i>0;i--) {
            document.getElementById("log-"+i).remove()
        }
    }
    for (i=player.upgradeCount;i>0;i--) {
        let newlog = document.createElement("p")
        let upg = getUpgradeInfo(i-1)
        newlog.id = "log-"+i
        newlog.className = "upglog"
        newlog.innerHTML = `[#${i}] ${upg.desc} - ${upg.reqDesc}`
        document.getElementById("upgradeLog").appendChild(newlog);
        if (i >= amtLogs) {
            amtLogs = i
        }
    }
}

function clearUpgLogs() {
    if (amtLogs >= 1) {
        for (i=amtLogs;i>0;i--) {
            document.getElementById("log-"+i).remove()
        }
    }
    amtLogs = 0
}

function attemptToUpgrade() {
    let info = getUpgradeInfo()
    if (info != null && info.cur().gte(info.req)) {
        player.upgradeCount++
        updateUpgraderUI()
        if (info.subF != null) info.subF()
    }
}

function hasUpgrade(id) {
    return player.upgradeCount>=id
}

function getUpgradeEffect(id) {
    return UPGS.upgrades[id].effect()
}

const UPGS = {
    upgrades: getUpgTemp(),
}