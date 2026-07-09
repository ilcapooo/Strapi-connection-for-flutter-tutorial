'use strict';

const { sort } = require('../../../../config/middlewares');

/**
 * pub service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::pub.pub', ({ strapi }) =>({
    async getAffordablePubs(maxPrice=15, order='price'){
        var sortOption;
        if(order=='name'){
            sortOption={name: 'asc'}
        }else if(order=="price"){
            sortOption={avgPrice: 'asc'}
        }else{
            sortOption={rating: 'desc'}
        }
        
        return await strapi.entityService.findMany('api::pub.pub', {
            filters:{
                avgPrice: {$lte: maxPrice}
            },
            populate: {
                picture:{
                    fields: ['name', 'url']
                }
            },
            sort: sortOption,
        })
    }
}));
