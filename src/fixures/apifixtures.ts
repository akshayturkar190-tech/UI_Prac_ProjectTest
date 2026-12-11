
import { test as basetest } from '@playwright/test';
import { apiHelpers } from '../api/apiHelper';

//define type of the api fixtures

type APIFixtures = {

    apiHelpers: apiHelpers
}

export let test = basetest.extend<APIFixtures>({

    apiHelpers: async ({ request }, use) => {
        let Apihelper = new apiHelpers(request, process.env.API_BASE_URL!);
        await use(Apihelper);

    }
})

export { expect } from '@playwright/test'