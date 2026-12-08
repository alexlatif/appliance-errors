import models from '../data/models.json';
export const modelIndex = models.models.map(m => ({model:true,c:m.model,b:m.brand,a:m.appliance,m:m.name,u:'/models/'+m.brand+'/'+m.slug+'/'}));
modelIndex.push({model:true,c:'GTW750CSL1WS',b:'GE',a:'washer',m:'GE GTW750CSL1WS model and diagnostic guide',u:'/brands/ge/washer/diagnostic-mode/'});
