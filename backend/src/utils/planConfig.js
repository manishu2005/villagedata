export const PLAN_LIMITS = {
    FREE:{
        price:0,
        daily:5000,
        burst:100,
        states:1,
        features:["Single State Access"],
    },
    PREMIUM:{
        price:49,
        daily:50000,
        burst:500,
        states:5,
        features:["Up to 5 States"],
    },
    PRO:{
        price:199,
        daily:300000,
        burst:2000,
        states:"ALL",
        features:["All States", "Priority Support"],
    },
    UNLIMITED:{
        price:499,
        daily:1000000,
        burst:5000,
        states:"ALL",
        features:["All States","SLA","Dedicated Support"]
    }
}