// pro cfg

const env = {
    DEV: {
        API: 'http://localhost:7801',
    },
    PROD: {
        API: 'https://api.teidepermit.eu',
    },
};


let cfg;
if (process.env.NODE_ENV === 'development') {
    cfg = env.DEV;
} else if (process.env.NODE_ENV === 'production') {
    cfg = env.PROD;
} else if (process.env.NODE_ENV === 'frontend') {
    cfg = env.PROD;
}else{
    cfg = env.DEV;
}

// Purchases are off. To turn them on: true here and PAYMENTS_ENABLED=true in elteide-api.
export const PURCHASES_ENABLED = false;

export const config = cfg;
console.log('env', {env: process.env.NODE_ENV, config});
