'use strict';

const { filter } = require('../../../../config/middlewares');

/**
 * pub controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::pub.pub', ({strapi})=>({
    async find(ctx) {
        let result  = await strapi.entityService.findMany('api::pub.pub', {populate: '*'});
        return result
    },

    async getAffordablePubs(ctx){
        const maxPrice=parseInt(ctx.query.maxPrice)||15;
        const order=ctx.query.order;
        const result=await strapi.service('api::pub.pub').getAffordablePubs(maxPrice, order);
        return result;
    }
}));
