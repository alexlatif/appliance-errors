import models from '../data/models.json';
export const modelIndex = models.models.map(m => ({model:true,c:m.model,b:m.brand,a:m.appliance,m:m.name,u:'/models/'+m.brand+'/'+m.slug+'/'}));
modelIndex.push({model:true,c:'KDTE204DSS0',b:'KitchenAid',a:'dishwasher',m:'KitchenAid KDTE204DSS0 diagnostic guide and tech sheet',u:'/brands/kitchenaid/dishwasher/diagnostic-mode/'});
modelIndex.push({model:true,c:'FGID2466QD0A',b:'Frigidaire',a:'dishwasher',m:'Frigidaire FGID2466QD0A display codes and service sheet',u:'/brands/frigidaire/dishwasher/diagnostic-mode/'});
modelIndex.push({model:true,c:'GTW750CSL1WS',b:'GE',a:'washer',m:'GE GTW750CSL1WS model and diagnostic guide',u:'/brands/ge/washer/diagnostic-mode/'});
