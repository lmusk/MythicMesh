export const whitelist = [
    'http://localhost:8080',
    'http://localhost:5173',
    'https://paytm7.com',
    'https://www.paytm7.com',
    'https://gpay7.com',
    'https://www.gpay7.com',
];

export type OriginContext = 'admin' | 'user';

export const allowedOrigin: Record<OriginContext, string[]> = {
    admin: [
        'http://localhost:8080'
    ],
    user: [
        'http://localhost:5173'
    ]
}