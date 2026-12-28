-- Modelo relacional: club <-> estadio con histórico de periodos.
CREATE TABLE club (
    id           BIGSERIAL PRIMARY KEY,
    wikidata_id  VARCHAR(20)  NOT NULL UNIQUE,
    name         VARCHAR(200) NOT NULL
);

CREATE TABLE stadium (
    id             BIGSERIAL PRIMARY KEY,
    wikidata_id    VARCHAR(20)  NOT NULL UNIQUE,
    name           VARCHAR(200) NOT NULL,
    municipality   VARCHAR(200),
    capacity       INTEGER CHECK (capacity IS NULL OR capacity >= 0),
    inception_year SMALLINT,
    latitude       DOUBLE PRECISION NOT NULL CHECK (latitude BETWEEN -90 AND 90),
    longitude      DOUBLE PRECISION NOT NULL CHECK (longitude BETWEEN -180 AND 180)
);

CREATE TABLE club_stadium (
    id         BIGSERIAL PRIMARY KEY,
    club_id    BIGINT NOT NULL REFERENCES club(id) ON DELETE CASCADE,
    stadium_id BIGINT NOT NULL REFERENCES stadium(id) ON DELETE CASCADE,
    start_year SMALLINT,
    end_year   SMALLINT,
    CHECK (start_year IS NULL OR end_year IS NULL OR start_year <= end_year)
);

-- Evita duplicados aunque start_year sea NULL (NULL no cuenta como igual en UNIQUE).
CREATE UNIQUE INDEX uq_club_stadium_periodo
    ON club_stadium (club_id, stadium_id, COALESCE(start_year, -1));

CREATE INDEX idx_club_name ON club (lower(name));
CREATE INDEX idx_stadium_name ON stadium (lower(name));
CREATE INDEX idx_club_stadium_club ON club_stadium (club_id);