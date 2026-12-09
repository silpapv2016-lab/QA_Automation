import{Homepage} from "..//pages//Homepage"
import {test as basename,expect} from '@playwright/test'

export const test=basename.extend({

home:async({page},use)=>
    {
      await use (new Homepage(page));
    }
})
export {expect};