// Consulta SPARQL: clubes de fútbol de España (Q29) con sus sedes (P115),
// incluyendo el periodo de uso (P580/P582) para reconstruir la evolución histórica.
export const SPARQL_QUERY = `
SELECT ?club ?clubLabel ?stadium ?stadiumLabel ?coord ?capacity ?inception
       ?municipalityLabel ?start ?end
WHERE {
  ?club wdt:P31 wd:Q476028 ;
        wdt:P17 wd:Q29 ;
        p:P115 ?venueStmt .
  ?venueStmt ps:P115 ?stadium .
  ?stadium wdt:P625 ?coord .
  OPTIONAL { ?venueStmt pq:P580 ?start. }
  OPTIONAL { ?venueStmt pq:P582 ?end. }
  OPTIONAL { ?stadium wdt:P1083 ?capacity. }
  OPTIONAL { ?stadium wdt:P571 ?inception. }
  OPTIONAL { ?stadium wdt:P131 ?municipality. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
ORDER BY ?clubLabel ?start
`;