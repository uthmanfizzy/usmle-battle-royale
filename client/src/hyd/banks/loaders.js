// Keep data behind the same dynamic imports as the individual study routes.
export const bankLoaders = {
  hy_diseases: () => import('./diseases'),
  hy_pathology: () => import('./patho'),
  hy_pharmacology: () => import('./pharm'),
  hy_bigotry: () => import('./bigotry'),
  hy_risk: () => import('./risk'),
  hy_anatomy: () => import('./anatomy'),
  hy_screening: () => import('./screening'),
  hy_prognosis: () => import('./prognosis'),
  hy_next_step: () => import('./nextstep'),
  uw_concise: () => import('./uwc'),
};
