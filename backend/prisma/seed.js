const prisma = require("../src/config/prisma");

async function main() {
    // await prisma.user.create({
    //     data: {
    //         clerkId: "test-clerk",
    //         email: "test@example.com",
    //         name: "Test User"
    //     }
    // });

    // await prisma.transaction.createMany({
    //     data: [

    //         {
    //             amount: 90000,
    //             type: "income",
    //             category: "Salary",
    //             merchant: "Company",
    //             date: new Date(),
    //             userId: "test-user"
    //         },

    //         {
    //             amount: 1500,
    //             type: "expense",
    //             category: "Food",
    //             merchant: "Restaurant",
    //             date: new Date(),
    //             userId: "test-user"
    //         },

    //         {
    //             amount: 3200,
    //             type: "expense",
    //             category: "Shopping",
    //             merchant: "Amazon",
    //             date: new Date(),
    //             userId: "test-user"
    //         }

    //     ]
    // });

    // await prisma.transaction.create({
    //     data: {
    //         amount: 5000,
    //         type: "expense",
    //         category: "Food",
    //         merchant: "McDonalds",
    //         date: new Date(),
    //         userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
    //     }
    // });

    await prisma.transaction.createMany({
        data: [

            {
                amount: 90000,
                type: "income",
                category: "Salary",
                merchant: "Company",
                note: "Monthly Salary",
                date: new Date("2026-03-01"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 1500,
                type: "expense",
                category: "Food",
                merchant: "McDonalds",
                note: "Dinner",
                date: new Date("2026-03-02"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 3200,
                type: "expense",
                category: "Shopping",
                merchant: "Amazon",
                note: "Headphones",
                date: new Date("2026-03-03"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 800,
                type: "expense",
                category: "Transportation",
                merchant: "Uber",
                note: "Office commute",
                date: new Date("2026-03-04"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 2500,
                type: "expense",
                category: "Groceries",
                merchant: "BigBasket",
                note: "Weekly groceries",
                date: new Date("2026-03-05"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 1200,
                type: "expense",
                category: "Entertainment",
                merchant: "Netflix",
                note: "Subscription",
                date: new Date("2026-03-06"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 4500,
                type: "expense",
                category: "Bills",
                merchant: "Electricity Board",
                note: "Electricity bill",
                date: new Date("2026-03-07"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 1800,
                type: "expense",
                category: "Health",
                merchant: "Apollo Pharmacy",
                note: "Medicines",
                date: new Date("2026-03-08"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 700,
                type: "expense",
                category: "Food",
                merchant: "Starbucks",
                note: "Coffee",
                date: new Date("2026-03-09"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            },

            {
                amount: 2000,
                type: "expense",
                category: "Transportation",
                merchant: "Ola",
                note: "Airport ride",
                date: new Date("2026-03-10"),
                userId: "b4dd405b-2b95-4020-b162-670f43b3f0f8"
            }

        ]
    });
    console.log("Seed data inserted");
}

main();