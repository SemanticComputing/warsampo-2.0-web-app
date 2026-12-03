const perspectiveID = 'cemeteries'

export const cemeteryProperties = `
    {
      <SUBQUERY_FILTER>
      ?id skos:prefLabel ?prefLabel__id .
      BIND(?prefLabel__id AS ?prefLabel__prefLabel)
      BIND(CONCAT("/${perspectiveID}/page/", REPLACE(STR(?id), "^.*\\\\/(.+)", "$1")) AS ?prefLabel__dataProviderUrl)
      BIND(?id as ?uri__id)
      BIND(?id as ?uri__dataProviderUrl)
      BIND(?id as ?uri__prefLabel)
    }
    UNION
    {
      <SUBQUERY_FILTER>
      ?id skos:altLabel ?altLabel .
    }
    UNION
    {
      <SUBQUERY_FILTER>
      ?id cemeteries:former_municipality ?formerMunicipality .
    }
    UNION
    {
      <SUBQUERY_FILTER>
      ?id cemeteries:current_municipality ?currentMunicipality .
    }
    UNION
    {
      <SUBQUERY_FILTER>
      ?id cemeteries:number_of_graves ?numberOfGraves .
    }
    UNION
    {
      <SUBQUERY_FILTER>
      ?id cemeteries:architect ?architect .
    }
    UNION
    {
      <SUBQUERY_FILTER>
      ?image__id crm-org:P138_represents ?id ;
                  crm-org:P138i_has_representation ?image__representation ;
                  dct:description ?image__content_description .
      FILTER(LANG(?image__content_description) = '<LANG>')

      OPTIONAL {
        ?id cemeteries:camera_club ?image__camera_club .
      }

      OPTIONAL {
        ?event crm-org:P94_has_created ?image__id ;
              crm-org:P14_carried_out_by ?image__photographer .
      }
      
      ?image__representation photographs:size photographs:lg ;
                      sch:contentUrl ?image__url .
      
      BIND(CONCAT(?image__content_description, ' (© ', COALESCE(?image__photographer, '-'), ', ' , COALESCE(?image__camera_club, '-'), ')') as ?image__description)
    }
`


export const cemeteryPropertiesInstancePage = `
    {
      BIND(<ID> as ?id)
      ?id skos:prefLabel ?prefLabel__id .
      BIND(?prefLabel__id AS ?prefLabel__prefLabel)
      BIND(CONCAT("/${perspectiveID}/page/", REPLACE(STR(?id), "^.*\\\\/(.+)", "$1")) AS ?prefLabel__dataProviderUrl)
      BIND(?id as ?uri__id)
      BIND(?id as ?uri__dataProviderUrl)
      BIND(?id as ?uri__prefLabel)
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id skos:altLabel ?altLabel .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:former_municipality ?formerMunicipality .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:current_municipality ?currentMunicipality .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:number_of_graves ?numberOfGraves .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:architect ?architect .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?image__id crm-org:P138_represents ?id ;
                  crm-org:P138i_has_representation ?image__representation ;
                  dct:description ?image__content_description .
      FILTER(LANG(?image__content_description) = '<LANG>')

      OPTIONAL {
        ?id cemeteries:camera_club ?image__camera_club .
      }

      OPTIONAL {
        ?event crm-org:P94_has_created ?image__id ;
              crm-org:P14_carried_out_by ?image__photographer .
      }
      
      ?image__representation photographs:size photographs:lg ;
                      sch:contentUrl ?image__url .
      
      BIND(CONCAT(?image__content_description, ' (© ', COALESCE(?image__photographer, '-'), ', ' , COALESCE(?image__camera_club, '-'), ')') as ?image__description)
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:address ?address .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id wgs84:lat ?lat .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id wgs84:long ?long .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:date_of_foundation ?dateOfFoundation .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:memorial ?memorial .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:memorial_sculptor ?memorialSculptor .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:memorial_unveiling_date ?memorialUnveilingDate .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id cemeteries:camera_club ?cameraClub .
    }
    UNION
    {
      BIND(<ID> as ?id)
      ?id dct:source ?source__id .
      ?source__id skos:prefLabel ?source__prefLabel .
      FILTER(LANG(?source__prefLabel) = '<LANG>')
    }
    UNION
    {
      BIND(<ID> AS ?id)
      ?id foaf:page ?externalPage__id .
      BIND(?externalPage__id AS ?externalPage__prefLabel)
      BIND(?externalPage__id AS ?externalPage__dataProviderUrl)
    }
`


export const cemeteryPlacesQuery = `
  SELECT ?id ?lat ?long ?markerColor
  (COUNT(DISTINCT ?cemetery) as ?instanceCount)
  WHERE {
    <FILTER>
    ?cemetery a warsa:Cemetery  ;
              wgs84:lat ?lat ;
              wgs84:long ?long .
    FILTER(datatype(?lat) = xsd:double)
    FILTER(datatype(?long) = xsd:double)
    BIND(?cemetery as ?id)
    BIND("blue" AS ?markerColor)
  }
  GROUP BY ?id ?lat ?long ?markerColor
`

export const placePropertiesInfoWindow = `
  ?id skos:prefLabel ?prefLabel__id .
  BIND(?prefLabel__id AS ?prefLabel__prefLabel)
  BIND(CONCAT("/cemeteries/page/", REPLACE(STR(?id), "^.*\\\\/(.+)", "$1")) AS ?prefLabel__dataProviderUrl)

  OPTIONAL {
    ?id cemeteries:number_of_graves ?numberOfGraves .
  }

  OPTIONAL {
    ?image__id crm-org:P138_represents ?id ;
                crm-org:P138i_has_representation ?image__representation .
    ?image__representation photographs:size photographs:sm ;
                          sch:contentUrl ?image__url .
  }
`

export const peopleBuriedAt = `
  OPTIONAL {
    <FILTER>
    ?related__id warsa:buried_in ?id .
    ?related__id skos:prefLabel ?related__prefLabel_ .
    OPTIONAL {
      GRAPH <http://ldf.fi/warsa/casualties_nv> {
        ?related__id warsa:buried_in ?id .
      }
      BIND(" (?)" as ?related__prefLabel_tail_)
    }
    BIND(CONCAT(?related__prefLabel_, COALESCE(?related__prefLabel_tail_, "")) AS ?related__prefLabel)
    BIND(CONCAT("/casualties/page/", REPLACE(STR(?related__id), "^.*\\\\/(.+)", "$1")) AS ?related__dataProviderUrl)
  }
`

export const casualtiesInstancePageQuery = `
  SELECT * WHERE { 
    BIND (<ID> as ?id)
    BIND (?id as ?uri__id)
    BIND (STR(?id) as ?uri__prefLabel)
    BIND (?id as ?uri__dataProviderUrl)
    {
      BIND (<ID> as ?id)
      ?id skos:prefLabel ?prefLabel__id .
      BIND (?prefLabel__id as ?prefLabel__prefLabel)
    }
    UNION {
      BIND (<ID> as ?id)
      ?id ^warsa:buried_in ?buriedCasualties__id .
      ?buriedCasualties__id skos:prefLabel ?buriedCasualties__prefLabel .

      OPTIONAL {
        GRAPH <http://ldf.fi/warsa/casualties_nv> {
          ?buriedCasualties__id warsa:buried_in ?id .
        }
        BIND("grey" as ?buriedCasualties__color)
        BIND("true" as ?buriedCasualties__unverified)
      }

      BIND(?prefLabel__id as ?prefLabel__prefLabel)
      BIND(CONCAT("/casualties/page/", REPLACE(STR(?buriedCasualties__id), "^.*\\\\/(.+)", "$1")) AS ?buriedCasualties__dataProviderUrl)
    }
  }
`

export const deathsByPerishingCategoryQuery = `
  SELECT ?category ?prefLabel (COUNT(DISTINCT ?record) as ?instanceCount)
  WHERE {
    BIND(<ID> as ?cemetery)
    ?cemetery a warsa:Cemetery .
    ?record a warsa:DeathRecord ;
            warsa:buried_in ?cemetery ;
            casualties:perishing_category ?category .
    OPTIONAL {
      ?category skos:prefLabel ?prefLabel_ .
    }
    BIND(COALESCE(?prefLabel_, ?category) as ?prefLabel)
    FILTER(LANG(?prefLabel) = '<LANG>')
  }
  GROUP BY ?category ?prefLabel
  ORDER BY DESC(?instanceCount)
`

export const deathsByRankQuery = `
  SELECT ?category ?prefLabel (COUNT(DISTINCT ?record) as ?instanceCount)
  WHERE {
    BIND(<ID> as ?cemetery)
    ?cemetery a warsa:Cemetery .
    ?record a warsa:DeathRecord ;
            warsa:buried_in ?cemetery ;
            casualties:rank ?category .
    OPTIONAL {
      ?category skos:prefLabel ?prefLabel_ .
    }
    BIND(COALESCE(?prefLabel_, ?category) as ?prefLabel)
    FILTER(LANG(?prefLabel) = '<LANG>')
  }
  GROUP BY ?category ?prefLabel
  ORDER BY DESC(?instanceCount)
`

export const deathsByUnitQuery = `
  SELECT ?category ?prefLabel (COUNT(DISTINCT ?record) as ?instanceCount)
  WHERE {
    BIND(<ID> as ?cemetery)
    ?cemetery a warsa:Cemetery .
    ?record a warsa:DeathRecord ;
            warsa:buried_in ?cemetery ;
            casualties:unit ?category .
    OPTIONAL {
      ?category skos:prefLabel ?prefLabel_ .
    }
    BIND(COALESCE(?prefLabel_, ?category) as ?prefLabel)
  }
  GROUP BY ?category ?prefLabel
  ORDER BY DESC(?instanceCount)
`

export const deathsByAgeQuery = `
  SELECT ?category ?prefLabel (COUNT(DISTINCT ?record) as ?instanceCount)
  WHERE {
    {
      BIND(<ID> as ?cemetery)
      ?cemetery a warsa:Cemetery .
      ?record a warsa:DeathRecord ;
              warsa:buried_in ?cemetery .
      
      ?record warsa:date_of_death ?dod . 
      ?record warsa:date_of_birth ?dob .
    
      FILTER(datatype(?dod) = xsd:date)
      FILTER(datatype(?dob) = xsd:date)

      # calculate age
      BIND((YEAR(?dod)-YEAR(?dob)-IF(MONTH(?dod) < MONTH(?dob), 1, IF(DAY(?dod) < DAY(?dob), 1, 0))) AS ?age)

      # group one person with age 1747 (or other people with unusually high ages) under muu / other to prevent visualization from unnecessarily filling in empty values
      BIND(IF(?age > 120, 'Muu / Other', ?age) as ?category)

      BIND(?category as ?prefLabel)
    }
  	UNION
    {
      BIND(<ID> as ?cemetery)
      ?cemetery a warsa:Cemetery .
      ?record a warsa:DeathRecord ;
              warsa:buried_in ?cemetery .
      
      ?record warsa:date_of_death ?dod . 
      ?record warsa:date_of_birth ?dob .
    
      FILTER(datatype(?dod) != xsd:date)
      
      BIND('Unknown' as ?category)
      BIND('Tuntematon / Unknown' as ?prefLabel)
    }
    UNION
    {
      BIND(<ID> as ?cemetery)
      ?cemetery a warsa:Cemetery .
      ?record a warsa:DeathRecord ;
              warsa:buried_in ?cemetery .
      
      ?record warsa:date_of_death ?dod . 
      ?record warsa:date_of_birth ?dob .
    
      FILTER(datatype(?dob) != xsd:date)
      
      BIND('Unknown' as ?category)
      BIND('Tuntematon / Unknown' as ?prefLabel)
    }
    UNION
    {
      BIND(<ID> as ?cemetery)
      ?cemetery a warsa:Cemetery .
      ?record a warsa:DeathRecord ;
              warsa:buried_in ?cemetery .
      
      FILTER NOT EXISTS { 
        ?record warsa:date_of_death [] . 
        ?record warsa:date_of_birth [] . 
      }
      
      BIND('Unknown' as ?category)
      BIND('Tuntematon / Unknown' as ?prefLabel)
    }
  }
  GROUP BY ?category ?prefLabel
  ORDER BY ASC(?prefLabel)
`

export const cemeteryMapQuery = `
  SELECT DISTINCT ?id ?lat ?long ?prefLabel ?dataProviderUrl ?markerColor
  WHERE {
    VALUES ?id { <ID> }
    ?id a warsa:Cemetery .
    ?id skos:prefLabel ?prefLabel .

    ?id wgs84:lat ?lat ; 
      wgs84:long ?long .

    FILTER(datatype(?lat) = xsd:double)
    FILTER(datatype(?long) = xsd:double)
    BIND("blue" AS ?markerColor)
  }
  GROUP BY ?id ?lat ?long ?prefLabel ?dataProviderUrl ?markerColor
`

export const cemeteryCasualtyMapQuery = `
  SELECT DISTINCT ?id ?lat ?long ?prefLabel ?dataProviderUrl ?description ?subheading ?markerColor
  WHERE {
    VALUES ?cemetery { <ID> }
    ?cemetery a warsa:Cemetery .

    ?id warsa:buried_in ?cemetery ;
                  casualties:municipality_of_death ?municipality__id .
    ?municipality__id casualties:wartime_municipality ?wartime_id ;
        skos:prefLabel ?municipality__prefLabel .
    ?wartime_id wgs84:lat ?lat ;
                wgs84:long ?long .

    FILTER(datatype(?lat) = xsd:double)
    FILTER(datatype(?long) = xsd:double)

    OPTIONAL {
      ?id warsa:date_of_death ?dod .
    }

    OPTIONAL {
      ?id casualties:perishing_category/skos:prefLabel ?subheading .
      FILTER(LANG(?subheading) = '<LANG>')
    }

    BIND(CONCAT(STR(?municipality__prefLabel), ', ', COALESCE(STR(?dod), '-')) AS ?description)

    ?id skos:prefLabel ?prefLabel .
    BIND(CONCAT("/casualties/page/", REPLACE(STR(?id), "^.*\\\\/(.+)", "$1")) AS ?dataProviderUrl)

    BIND("red" AS ?markerColor)
  }
  GROUP BY ?id ?lat ?long ?prefLabel ?dataProviderUrl ?description ?subheading ?markerColor
`