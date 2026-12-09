export const actionFields = {
  search_submitted: ['surface','catalog_term','result_count'],
  search_zero_results: ['surface','result_count'],
  site_search_click: ['surface','catalog_term','guide_id','result_count'],
  model_selected: ['surface','catalog_term','guide_id'],
  guide_opened: ['guide_id'],
  retailer_outbound: ['retailer','guide_id'],
  feedback_prompt_view: ['guide_id'],
  fix_feedback: ['guide_id','code_id','vote'],
  fix_feedback_reason: ['guide_id','code_id','reason'],
  mobile_web_vital: ['metric_name','metric_value','metric_id','page_family'],
} as const;

export function guideAction(name: keyof typeof actionFields, properties: Record<string,string|number>) {
  if (location.origin !== 'https://applianceerrors.com') return;
  const fields: Record<string,string|number> = {};
  for (const key of actionFields[name]) if (key in properties) fields[key] = properties[key];
  (window as Window & {gtag?: Function}).gtag?.('event',name,fields);
  window.dispatchEvent(new CustomEvent('ae:guide-action',{detail:{name,fields}}));
}
