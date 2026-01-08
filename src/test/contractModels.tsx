export const responseContractVersion = {
  id: '9a11c04e-2954-4f62-8439-a74eac9b3fd6',
  dataContractId: '294975f0-a953-454e-a009-abae7968a21e',
  version: '1.0.0',
  content: {
    team: [
      {
        name: 'John Doe',
        role: 'Data Steward',
        contact: 'john.doe@santander.com',
      },
      {
        name: 'Jane Smith',
        role: 'Data Engineer',
        contact: 'jane.smith@santander.com',
      },
    ],
    schema: [
      {
        name: 'rxdt016 - rendimentos',
        tags: ['BGS'],
        properties: [
          {
            name: 'tp_recb',
            required: true,
            description: 'Tipo de recebimento',
            logical_type: 'string',
            business_name: 'Tipo Recebimento',
            physical_name: 'tp_recb',
            physical_type: 'String',
            classification: 'PUBLIC',
          },
          {
            name: 'tp_cart',
            required: true,
            description: 'Tipo de cartão',
            logical_type: 'string',
            business_name: 'Tipo Cartão',
            physical_name: 'tp_cart',
            physical_type: 'String',
            classification: 'PUBLIC',
          },
        ],
        description: 'ingestao da tabela',
        business_name: 'rxdt016',
        physical_name: 'rxdt016',
        custom_properties: {
          header: false,
          encoding: 'UTF-8',
          delimiter: ';',
        },
      },
    ],
    quality: {
      sla: {
        freshness: 'D+1',
        availability: '99.5%',
      },
      retention: {
        policy: '7_years',
        archive_after: '2_years',
      },
      monitoring: {
        anomaly_detection: true,
        data_quality_checks: true,
      },
    },
    servers: {
      production: {
        source: [
          {
            host: 'bdrcdh07np006',
            path: '/produtos/bdr/mf/RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            type: 'FILESYSTEM',
            has_bst: true,
            filename: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            provider: 'filesystem',
            chunk_size: 524288000,
            bst_pattern: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..BST',
            description: 'FileSystem server used for staging files',
            file_format: 'CSV',
            custom_properties: {
              time_limit: '720',
              minimum_size: '0B',
              odate_format: 'DDMMYY',
              search_interval: '60',
            },
          },
        ],
        target: [
          {
            path: '/raw/ingestao/rxdt016/dat_ref_carga=%%$OYEAR.-%%OMONTH.-%%ODAY./RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            type: 'AZUREDL',
            filename: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            container: 'stbr-bgs',
            write_mode: 'append',
            description: 'Raw Layer in Data Lake',
            file_format: 'CSV',
            account_name: 'sbrp1zb1stabdrbrscrit005',
          },
        ],
      },
      certification: {
        source: [
          {
            path: '/produtos/bdr/mf/RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            type: 'FILESYSTEM',
            has_bst: true,
            filename: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            provider: 'filesystem',
            chunk_size: 524288000,
            bst_pattern: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..BST',
            description: 'FileSystem server used for staging files',
            file_format: 'CSV',
            custom_properties: {
              time_limit: '720',
              minimum_size: '0B',
              odate_format: 'DDMMYY',
              search_interval: '60',
            },
          },
        ],
        target: [
          {
            path: '/raw/ingestao/rxdt016/dat_ref_carga=%%$OYEAR.-%%OMONTH.-%%ODAY./RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            type: 'AZUREDL',
            filename: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            container: 'stbr-bgs',
            write_mode: 'append',
            description: 'Raw Layer in Data Lake',
            file_format: 'CSV',
            account_name: 'sbri1zb1stabdrbrscrit005',
          },
        ],
      },
      preproduction: {
        source: [
          {
            path: '/produtos/bdr/mf/RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            type: 'FILESYSTEM',
            has_bst: true,
            filename: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            provider: 'filesystem',
            chunk_size: 524288000,
            bst_pattern: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..BST',
            description: 'FileSystem server used for staging files',
            file_format: 'CSV',
            custom_properties: {
              time_limit: '720',
              minimum_size: '0B',
              odate_format: 'DDMMYY',
              search_interval: '60',
            },
          },
        ],
        target: [
          {
            path: '/raw/ingestao/rxdt016/dat_ref_carga=%%$OYEAR.-%%OMONTH.-%%ODAY./RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            type: 'AZUREDL',
            filename: 'RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            container: 'stbr-bgs',
            write_mode: 'append',
            description: 'Raw Layer in Data Lake',
            file_format: 'CSV',
            account_name: 'sbri1zb1stabdrbrscrit005',
          },
        ],
      },
    },
    components: [
      {
        name: 'technical_ingestion',
        type: 'hermes',
        properties: {
          source: {
            host: '{{ .Values.source_host }}',
            port: '{{ .Values.source_port }}',
            user: '{{ .Values.source_username }}',
            database: '{{ .Values.source_database }}',
            provider: 'sqlserver',
            chunk_size: 524288000,
            query_table: 'table_name',
            query_columns: ['column1', 'column2', 'column3'],
            query_filters: ["column1 = 'value1'", 'column2 > 100'],
          },
          target: {
            path: '/raw/ingestao/rxdt016/dat_ref_carga=%%$OYEAR.-%%OMONTH.-%%ODAY./RXDT016_F_P00DX%%ODAY.%%OMONTH.%%OYEAR..CSV',
            provider: 'azuredl',
            client_id: '{{ .Values.target_client_id }}',
            container: 'stbr-bgs',
            delimiter: ',',
            tenant_id: '{{ .Values.target_tenant_id }}',
            compression: 'gzip',
            account_name: '{{ .Values.target_account_name }}',
          },
        },
        description: 'Extract and Load data to Landing Zone',
      },
      {
        name: 'functional_ingestion',
        type: 'prometheus',
        properties: {
          source: {
            pks: ['id', 'amount'],
            file: {
              path: '/path/to/file.csv',
              type: 'csv',
              header: true,
              delimiter: ',',
            },
            type: 'file',
            validation: {
              output_path: '/Volumes/data/curated/validation_output',
              file_size_validation: {
                type: 'percent_range',
                percent: 10,
                validation_policy: 'critical',
              },
            },
            filtering_fields: ['data_date_part', 'country'],
            filtering_values: ['20230101', 'ES'],
          },
          target: {
            clustering: {
              columns: ['date_date_part', 'country'],
            },
            statistics: {
              columns: ['id', 'amount'],
              apply_noscan: false,
            },
            table_name: '{{ .Values.target_table_name }}',
            schema_name: '{{ .Values.target_schema_name }}',
            catalog_name: '{{ .Values.target_catalog_name }}',
            optimization: {
              where_clause: 'amount > 1000',
            },
            table_properties: {
              comment: 'This is a comment for the table.',
              add_tblproperties: {
                property1: 'value1',
                property2: 'value2',
              },
              remove_tblproperties: ['property_to_remove'],
            },
          },
          ingestion: {
            mode: 'incremental',
            type: 'accumulation',
          },
        },
        description: 'Ingest data into Curated Zone',
      },
      {
        name: 'anonymization',
        type: 'calypso',
        properties: {
          target: {
            fields: [
              {
                name: 'field1',
                visible_chars: 2,
                hashing_algorithm: 'SHA256',
                sensitivity_method: 'hashing',
              },
              {
                name: 'amount',
                masking_type: 'asterisk',
                visible_chars: 2,
                sensitivity_method: 'masking',
              },
            ],
            view_name: 'my_output_table_name',
            schema_name: 'schema',
            catalog_name: 'catalog',
            properties_parameters: {
              key1: 'value1',
              key2: 'value2',
            },
            delete_properties_parameters: ['key1', 'key2'],
            process_properties_parameters: {
              hash_key: 'dev_global.shared.salt',
              hash_field: 'salt',
              path_hash_key: true,
            },
          },
        },
      },
    ],
    scheduling: {
      schedule: [
        {
          name: 'rxdt016_ingestion_pipeline',
          steps: [
            {
              when: {
                calendar: 'OFICIAL',
                from_time: '2300',
                periodicity: 'daily',
                days_relation: 'OR',
              },
              component: 'technical_ingestion',
              depends_on: [],
              custom_sub_app: '{{ .Values.sub_application }}',
              notify_urgency: '{{ .Values.notify_urgency }}',
              days_keep_active: '3',
            },
            {
              when: {
                calendar: 'OFICIAL',
                from_time: '2300',
                periodicity: 'daily',
                days_relation: 'OR',
              },
              component: 'functional_ingestion',
              depends_on: ['technical_ingestion'],
              custom_sub_app: '{{ .Values.sub_application }}',
              notify_urgency: '{{ .Values.notify_urgency }}',
              days_keep_active: '3',
            },
          ],
          properties: {
            folder: 'BGS-INGESTION',
            ctm_server: '{{ .Values.ctm_server }}',
            service_now_group: 'STBR-SUST-BIGDATA',
          },
          description: 'Main ingestion pipeline for rxdt016 data',
          output_contract: 'rxdt016',
        },
      ],
      scheduler: 'ControlM',
    },
  },
  publishedDateTime: '2025-09-02T21:28:20Z',
  createdDateTime: '2025-09-02T19:28:20Z',
};

export const responseContractSchema = {
  id: '223e4567-e89b-12d3-a456-426614174001',
  name: 'b_stbr_teste',
  domainId: '123e4567-e89b-12d3-a456-426614174001',
  subDomainId: '123e4567-e89b-12d3-a456-426614174021',
  description: 'Schema for bronze database',
  createdDateTime: '2025-07-07T18:55:33Z',
  updatedDateTime: '2025-07-07T18:55:33Z',
};

export const responseContractDetails = {
  id: '294975f0-a953-454e-a009-abae7968a21e',
  name: 'Order Data Sharing Contract',
  schemaId: '223e4567-e89b-12d3-a456-426614174001',
  description: 'ingestao da tabela bronze rxdt016',
  tags: [
    {
      categoryId: '550e8400-e29b-41d4-a716-446655440001',
      categoryName: 'typology',
      valueId: '660e8400-e29b-41d4-a716-446655440001',
      value: 'ingestion',
      description: 'Data in raw format as received from source systems',
    },
    {
      categoryId: '550e8400-e29b-41d4-a716-446655440002',
      categoryName: 'layer',
      valueId: '660e8400-e29b-41d4-a716-446655440007',
      value: 'bronze',
      description: 'Data in bronze layer with basic cleansing and validation',
    },
    {
      categoryId: '550e8400-e29b-41d4-a716-446655440003',
      categoryName: 'status',
      valueId: '660e8400-e29b-41d4-a716-446655440003',
      value: 'draft',
      description: 'Data in raw format as received from source systems',
    },
  ],
  createdDateTime: '2025-09-02T19:23:02Z',
  updatedDateTime: '2025-09-02T19:23:02Z',
};

export const responseContractDetailsNormalized = {
  id: '294975f0-a953-454e-a009-abae7968a21e',
  schemaId: '223e4567-e89b-12d3-a456-426614174001',
  name: 'rxdt016',
  description: 'ingestao da tabela bronze rxdt016',
  createdAt: '02/09/2025',
  updatedAt: '02/09/2025',
  tags: [
    {
      category: 'layer',
      value: 'Bronze',
    },
    {
      category: 'status',
      value: 'Draft',
    },
  ],
  version: responseContractVersion,
  schema: responseContractSchema,
};

export const responseDataProducts = {
  id: 'c5a64df0-8501-47ae-9f37-7383fa1867e3',
  dataContractId: '294975f0-a953-454e-a009-abae7968a21e',
  name: 'Auth Check',
  application: 'AUTCK',
  gitRepository: 'tbr-gdpcore-dtcontrctsmngr',
  repositoryUrl: 'https://github.com/santander-group-f1rst-digital-gln/tbr-gdpcore-dtcontrctsmngr',
  createdDateTime: '2025-10-08T13:59:17.131478Z',
  updatedDateTime: '2025-10-08T13:59:17.131480Z',
};
