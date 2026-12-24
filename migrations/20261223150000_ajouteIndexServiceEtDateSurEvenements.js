exports.up = async knex =>
    knex.raw(`
        CREATE INDEX evenements_id_service_date_index
            ON journal_mss.evenements ((donnees ->> 'idService'), date)
    `);

exports.down = async knex =>
    knex.raw('DROP INDEX journal_mss.evenements_id_service_date_index');
