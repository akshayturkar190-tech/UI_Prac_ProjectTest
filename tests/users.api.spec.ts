
import { apiHelpers } from "../src/api/apiHelper";
import { test, expect } from '../src/fixures/apifixtures';
import * as allure from "allure-js-commons";

const token = process.env.API_tokenn;

let auth_headerr = {
    Authorization: `Bearer ${token}`
};

let useridd: number;

test.describe.serial('running end to end rest crud operations', () => {
    test('fetch users using GET method', async ({ apiHelpers }) => {
        let response = await apiHelpers.get('/public/v2/users', auth_headerr);
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    })

    test('create a fresh user by POST method', async ({ apiHelpers }) => {
        await allure.suite("Login Tests");
        await allure.severity("critical");
        await allure.feature("Authentication");
        await allure.story("Valid Login");
        await allure.description("Verify user can login with valid credentials");


        let userDataa = {
            name: 'Ats Turkar',
            email: `turkar_pws${Date.now()}@opespec.com`,
            gender: 'male',
            status: 'active'
        };
        let response = await apiHelpers.post('/public/v2/users', userDataa, auth_headerr);


        allure.step("verify the status code", async () => {
            expect(response.status).toBe(201);
        });

        useridd = response.body.id;

        allure.step("verify the name is correct", async () => {
            expect(response.body.name).toBe('Ats Turkar');

        });
        console.log('created user id ', useridd);

    })

    test('update the user data using PUT method', async ({ apiHelpers }) => {
        let userDataa = {
            gender: 'female',
            status: 'inactive'
        };
        let response = await apiHelpers.put(`/public/v2/users/${useridd}`, userDataa, auth_headerr);
        expect(response.status).toBe(200);
        expect(response.body.gender).toBe(userDataa.gender);
        expect(response.body.status).toBe(userDataa.status);
    });



})

