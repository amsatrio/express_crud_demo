// Generated from the Go reference entities and the hospital database schema.
// Do not edit by hand unless the schema changes.
export const TABLES = {
  "m_admin": {
    "table": "m_admin",
    "route": "m-admin",
    "name": "Admin",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "biodataId",
        "column": "biodata_id",
        "type": "integer"
      },
      {
        "field": "code",
        "column": "code",
        "type": "string",
        "maxLength": 10
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "biodataId",
      "code",
      "isDelete"
    ],
    "searchFields": [
      "code"
    ]
  },
  "m_bank": {
    "table": "m_bank",
    "route": "m-bank",
    "name": "Bank",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "vaCode",
        "column": "va_code",
        "type": "string",
        "maxLength": 10
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "vaCode",
      "isDelete"
    ],
    "searchFields": [
      "name",
      "va_code"
    ]
  },
  "m_biodata": {
    "table": "m_biodata",
    "route": "m-biodata",
    "name": "Biodata",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "fullname",
        "column": "fullname",
        "type": "string",
        "maxLength": 255
      },
      {
        "field": "mobilePhone",
        "column": "mobile_phone",
        "type": "string",
        "maxLength": 15
      },
      {
        "field": "image",
        "column": "image",
        "type": "blob"
      },
      {
        "field": "imagePath",
        "column": "image_path",
        "type": "string",
        "maxLength": 255
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "fullname",
      "mobilePhone",
      "image",
      "imagePath",
      "isDelete"
    ],
    "searchFields": [
      "fullname",
      "mobile_phone",
      "image_path"
    ]
  },
  "m_biodata_address": {
    "table": "m_biodata_address",
    "route": "m-biodata-address",
    "name": "BiodataAddress",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "biodataId",
        "column": "biodata_id",
        "type": "integer"
      },
      {
        "field": "label",
        "column": "label",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "recipient",
        "column": "recipient",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "recipientPhoneNumber",
        "column": "recipient_phone_number",
        "type": "string",
        "maxLength": 15
      },
      {
        "field": "locationId",
        "column": "location_id",
        "type": "integer"
      },
      {
        "field": "postalCode",
        "column": "postal_code",
        "type": "string",
        "maxLength": 10
      },
      {
        "field": "address",
        "column": "address",
        "type": "string"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "biodataId",
      "label",
      "recipient",
      "recipientPhoneNumber",
      "locationId",
      "postalCode",
      "address",
      "isDelete"
    ],
    "searchFields": [
      "label",
      "recipient",
      "recipient_phone_number",
      "postal_code",
      "address"
    ]
  },
  "m_biodata_attachment": {
    "table": "m_biodata_attachment",
    "route": "m-biodata-attachment",
    "name": "BiodataAttachment",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "biodataId",
        "column": "biodata_id",
        "type": "integer"
      },
      {
        "field": "fileName",
        "column": "file_name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "filePath",
        "column": "file_path",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "fileSize",
        "column": "file_size",
        "type": "integer"
      },
      {
        "field": "file",
        "column": "file",
        "type": "blob"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "biodataId",
      "fileName",
      "filePath",
      "fileSize",
      "file",
      "isDelete"
    ],
    "searchFields": [
      "file_name",
      "file_path"
    ]
  },
  "m_blood_group": {
    "table": "m_blood_group",
    "route": "m-blood-group",
    "name": "BloodGroup",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "code",
        "column": "code",
        "type": "string",
        "maxLength": 5
      },
      {
        "field": "descrtiption",
        "column": "descrtiption",
        "type": "string",
        "maxLength": 255
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "code",
      "descrtiption",
      "isDelete"
    ],
    "searchFields": [
      "code",
      "descrtiption"
    ]
  },
  "m_courier": {
    "table": "m_courier",
    "route": "m-courier",
    "name": "Courier",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_courier_type": {
    "table": "m_courier_type",
    "route": "m-courier-type",
    "name": "CourierType",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "courierId",
        "column": "courier_id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 20
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "courierId",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_customer": {
    "table": "m_customer",
    "route": "m-customer",
    "name": "Customer",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "biodataId",
        "column": "biodata_id",
        "type": "integer"
      },
      {
        "field": "dob",
        "column": "dob",
        "type": "date"
      },
      {
        "field": "gender",
        "column": "gender",
        "type": "string",
        "maxLength": 1
      },
      {
        "field": "bloodGroupId",
        "column": "blood_group_id",
        "type": "integer"
      },
      {
        "field": "rhesusType",
        "column": "rhesus_type",
        "type": "string",
        "maxLength": 5
      },
      {
        "field": "height",
        "column": "height",
        "type": "decimal"
      },
      {
        "field": "weight",
        "column": "weight",
        "type": "decimal"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "biodataId",
      "dob",
      "gender",
      "bloodGroupId",
      "rhesusType",
      "height",
      "weight",
      "isDelete"
    ],
    "searchFields": [
      "dob",
      "gender",
      "rhesus_type"
    ]
  },
  "m_customer_member": {
    "table": "m_customer_member",
    "route": "m-customer-member",
    "name": "CustomerMember",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "parentBiodataId",
        "column": "parent_biodata_id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "customerRelationId",
        "column": "customer_relation_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "parentBiodataId",
      "customerId",
      "customerRelationId",
      "isDelete"
    ],
    "searchFields": []
  },
  "m_customer_relation": {
    "table": "m_customer_relation",
    "route": "m-customer-relation",
    "name": "CustomerRelation",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_doctor": {
    "table": "m_doctor",
    "route": "m-doctor",
    "name": "Doctor",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "biodataId",
        "column": "biodata_id",
        "type": "integer"
      },
      {
        "field": "strCode",
        "column": "str_code",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "biodataId",
      "strCode",
      "isDelete"
    ],
    "searchFields": [
      "str_code"
    ]
  },
  "m_doctor_education": {
    "table": "m_doctor_education",
    "route": "m-doctor-education",
    "name": "DoctorEducation",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "doctorId",
        "column": "doctor_id",
        "type": "integer"
      },
      {
        "field": "educationLevelId",
        "column": "education_level_id",
        "type": "integer"
      },
      {
        "field": "institutionName",
        "column": "institution_name",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "major",
        "column": "major",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "startYear",
        "column": "start_year",
        "type": "string",
        "maxLength": 4
      },
      {
        "field": "endYear",
        "column": "end_year",
        "type": "string",
        "maxLength": 4
      },
      {
        "field": "isLastEducation",
        "column": "is_last_education",
        "type": "boolean"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "doctorId",
      "educationLevelId",
      "institutionName",
      "major",
      "startYear",
      "endYear",
      "isLastEducation",
      "isDelete"
    ],
    "searchFields": [
      "institution_name",
      "major",
      "start_year",
      "end_year"
    ]
  },
  "m_education_level": {
    "table": "m_education_level",
    "route": "m-education-level",
    "name": "EducationLevel",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 10
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_location": {
    "table": "m_location",
    "route": "m-location",
    "name": "Location",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "parentId",
        "column": "parent_id",
        "type": "integer"
      },
      {
        "field": "locationLevelId",
        "column": "location_level_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "parentId",
      "locationLevelId",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_location_level": {
    "table": "m_location_level",
    "route": "m-location-level",
    "name": "LocationLevel",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "abbreviation",
        "column": "abbreviation",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "abbreviation",
      "isDelete"
    ],
    "searchFields": [
      "name",
      "abbreviation"
    ]
  },
  "m_medical_facility": {
    "table": "m_medical_facility",
    "route": "m-medical-facility",
    "name": "MedicalFacility",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "medicalFacilityCategoryId",
        "column": "medical_facility_category_id",
        "type": "integer"
      },
      {
        "field": "locationId",
        "column": "location_id",
        "type": "integer"
      },
      {
        "field": "fullAddress",
        "column": "full_address",
        "type": "string"
      },
      {
        "field": "email",
        "column": "email",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "phoneCode",
        "column": "phone_code",
        "type": "string",
        "maxLength": 10
      },
      {
        "field": "phone",
        "column": "phone",
        "type": "string",
        "maxLength": 15
      },
      {
        "field": "fax",
        "column": "fax",
        "type": "string",
        "maxLength": 15
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "medicalFacilityCategoryId",
      "locationId",
      "fullAddress",
      "email",
      "phoneCode",
      "phone",
      "fax",
      "isDelete"
    ],
    "searchFields": [
      "name",
      "full_address",
      "email",
      "phone_code",
      "phone",
      "fax"
    ]
  },
  "m_medical_facility_category": {
    "table": "m_medical_facility_category",
    "route": "m-medical-facility-category",
    "name": "MedicalFacilityCategory",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_medical_facility_schedule": {
    "table": "m_medical_facility_schedule",
    "route": "m-medical-facility-schedule",
    "name": "MedicalFacilitySchedule",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "medicalFacilityId",
        "column": "medical_facility_id",
        "type": "integer"
      },
      {
        "field": "day",
        "column": "day",
        "type": "string",
        "maxLength": 10
      },
      {
        "field": "timeScheduleStart",
        "column": "time_schedule_start",
        "type": "string",
        "maxLength": 10
      },
      {
        "field": "timeScheduleEnd",
        "column": "time_schedule_end",
        "type": "string",
        "maxLength": 10
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "medicalFacilityId",
      "day",
      "timeScheduleStart",
      "timeScheduleEnd",
      "isDelete"
    ],
    "searchFields": [
      "day",
      "time_schedule_start",
      "time_schedule_end"
    ]
  },
  "m_medical_item": {
    "table": "m_medical_item",
    "route": "m-medical-item",
    "name": "MedicalItem",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "medicalItemCategoryId",
        "column": "medical_item_category_id",
        "type": "integer"
      },
      {
        "field": "composition",
        "column": "composition",
        "type": "string"
      },
      {
        "field": "medicalItemSegmentationId",
        "column": "medical_item_segmentation_id",
        "type": "integer"
      },
      {
        "field": "manufacturer",
        "column": "manufacturer",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "indication",
        "column": "indication",
        "type": "string"
      },
      {
        "field": "dosage",
        "column": "dosage",
        "type": "string"
      },
      {
        "field": "directions",
        "column": "directions",
        "type": "string"
      },
      {
        "field": "contraindication",
        "column": "contraindication",
        "type": "string"
      },
      {
        "field": "caution",
        "column": "caution",
        "type": "string"
      },
      {
        "field": "packaging",
        "column": "packaging",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "priceMax",
        "column": "price_max",
        "type": "integer"
      },
      {
        "field": "priceMin",
        "column": "price_min",
        "type": "integer"
      },
      {
        "field": "image",
        "column": "image",
        "type": "blob"
      },
      {
        "field": "imagePath",
        "column": "image_path",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "medicalItemCategoryId",
      "composition",
      "medicalItemSegmentationId",
      "manufacturer",
      "indication",
      "dosage",
      "directions",
      "contraindication",
      "caution",
      "packaging",
      "priceMax",
      "priceMin",
      "image",
      "imagePath",
      "isDelete"
    ],
    "searchFields": [
      "name",
      "composition",
      "manufacturer",
      "indication",
      "dosage",
      "directions",
      "contraindication",
      "caution",
      "packaging",
      "image_path"
    ]
  },
  "m_medical_item_category": {
    "table": "m_medical_item_category",
    "route": "m-medical-item-category",
    "name": "MedicalItemCategory",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_medical_item_segmentation": {
    "table": "m_medical_item_segmentation",
    "route": "m-medical-item-segmentation",
    "name": "MedicalItemSegmentation",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_menu": {
    "table": "m_menu",
    "route": "m-menu",
    "name": "Menu",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 20
      },
      {
        "field": "url",
        "column": "url",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "parentId",
        "column": "parent_id",
        "type": "integer"
      },
      {
        "field": "bigIcon",
        "column": "big_icon",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "smallIcon",
        "column": "small_icon",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "url",
      "parentId",
      "bigIcon",
      "smallIcon",
      "isDelete"
    ],
    "searchFields": [
      "name",
      "url",
      "big_icon",
      "small_icon"
    ]
  },
  "m_menu_role": {
    "table": "m_menu_role",
    "route": "m-menu-role",
    "name": "MenuRole",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "menuId",
        "column": "menu_id",
        "type": "integer"
      },
      {
        "field": "roleId",
        "column": "role_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "menuId",
      "roleId",
      "isDelete"
    ],
    "searchFields": []
  },
  "m_payment_method": {
    "table": "m_payment_method",
    "route": "m-payment-method",
    "name": "PaymentMethod",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_role": {
    "table": "m_role",
    "route": "m-role",
    "name": "Role",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 20
      },
      {
        "field": "code",
        "column": "code",
        "type": "string",
        "maxLength": 20
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "code",
      "isDelete"
    ],
    "searchFields": [
      "name",
      "code"
    ]
  },
  "m_specialization": {
    "table": "m_specialization",
    "route": "m-specialization",
    "name": "Specialization",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "m_user": {
    "table": "m_user",
    "route": "m-user",
    "name": "User",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "biodataId",
        "column": "biodata_id",
        "type": "integer"
      },
      {
        "field": "roleId",
        "column": "role_id",
        "type": "integer"
      },
      {
        "field": "email",
        "column": "email",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "password",
        "column": "password",
        "type": "string",
        "maxLength": 255
      },
      {
        "field": "loginAttempt",
        "column": "login_attempt",
        "type": "integer"
      },
      {
        "field": "isLocked",
        "column": "is_locked",
        "type": "boolean"
      },
      {
        "field": "lastLogin",
        "column": "last_login",
        "type": "datetime"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "biodataId",
      "roleId",
      "email",
      "password",
      "loginAttempt",
      "isLocked",
      "lastLogin",
      "isDelete"
    ],
    "searchFields": [
      "email"
    ]
  },
  "m_wallet_default_nominal": {
    "table": "m_wallet_default_nominal",
    "route": "m-wallet-default-nominal",
    "name": "WalletDefaultNominal",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "nominal",
        "column": "nominal",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "nominal",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_appointment": {
    "table": "t_appointment",
    "route": "t-appointment",
    "name": "Appointment",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "doctorOfficeId",
        "column": "doctor_office_id",
        "type": "integer"
      },
      {
        "field": "doctorOfficeScheduleId",
        "column": "doctor_office_schedule_id",
        "type": "integer"
      },
      {
        "field": "doctorOfficeTreatmentId",
        "column": "doctor_office_treatment_id",
        "type": "integer"
      },
      {
        "field": "appointmentDate",
        "column": "appointment_date",
        "type": "date"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerId",
      "doctorOfficeId",
      "doctorOfficeScheduleId",
      "doctorOfficeTreatmentId",
      "appointmentDate",
      "isDelete"
    ],
    "searchFields": [
      "appointment_date"
    ]
  },
  "t_appointment_cancellation": {
    "table": "t_appointment_cancellation",
    "route": "t-appointment-cancellation",
    "name": "AppointmentCancellation",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "appointmentId",
        "column": "appointment_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "appointmentId",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_appointment_done": {
    "table": "t_appointment_done",
    "route": "t-appointment-done",
    "name": "AppointmentDone",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "appointmentId",
        "column": "appointment_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "appointmentId",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_appointment_reschedule_history": {
    "table": "t_appointment_reschedule_history",
    "route": "t-appointment-reschedule-history",
    "name": "AppointmentRescheduleHistory",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "appointmentId",
        "column": "appointment_id",
        "type": "integer"
      },
      {
        "field": "doctorOfficeScheduleId",
        "column": "doctor_office_schedule_id",
        "type": "integer"
      },
      {
        "field": "doctorOfficeTreatmentId",
        "column": "doctor_office_treatment_id",
        "type": "integer"
      },
      {
        "field": "appointmentDate",
        "column": "appointment_date",
        "type": "date"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "appointmentId",
      "doctorOfficeScheduleId",
      "doctorOfficeTreatmentId",
      "appointmentDate",
      "isDelete"
    ],
    "searchFields": [
      "appointment_date"
    ]
  },
  "t_courier_discount": {
    "table": "t_courier_discount",
    "route": "t-courier-discount",
    "name": "CourierDiscount",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "courierTypeId",
        "column": "courier_type_id",
        "type": "integer"
      },
      {
        "field": "value",
        "column": "value",
        "type": "decimal"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "courierTypeId",
      "value",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_current_doctor_specialization": {
    "table": "t_current_doctor_specialization",
    "route": "t-current-doctor-specialization",
    "name": "CurrentDoctorSpecialization",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "doctorId",
        "column": "doctor_id",
        "type": "integer"
      },
      {
        "field": "specializationId",
        "column": "specialization_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "doctorId",
      "specializationId",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_customer_chat": {
    "table": "t_customer_chat",
    "route": "t-customer-chat",
    "name": "CustomerChat",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "doctorId",
        "column": "doctor_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerId",
      "doctorId",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_customer_chat_history": {
    "table": "t_customer_chat_history",
    "route": "t-customer-chat-history",
    "name": "CustomerChatHistory",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerChatId",
        "column": "customer_chat_id",
        "type": "integer"
      },
      {
        "field": "chatContent",
        "column": "chat_content",
        "type": "string"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerChatId",
      "chatContent",
      "isDelete"
    ],
    "searchFields": [
      "chat_content"
    ]
  },
  "t_customer_custom_nominal": {
    "table": "t_customer_custom_nominal",
    "route": "t-customer-custom-nominal",
    "name": "CustomerCustomNominal",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "nominal",
        "column": "nominal",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerId",
      "nominal",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_customer_registered_card": {
    "table": "t_customer_registered_card",
    "route": "t-customer-registered-card",
    "name": "CustomerRegisteredCard",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "cardNumber",
        "column": "card_number",
        "type": "string",
        "maxLength": 20
      },
      {
        "field": "validityPeriod",
        "column": "validity_period",
        "type": "date"
      },
      {
        "field": "cvv",
        "column": "cvv",
        "type": "string",
        "maxLength": 5
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerId",
      "cardNumber",
      "validityPeriod",
      "cvv",
      "isDelete"
    ],
    "searchFields": [
      "card_number",
      "validity_period"
    ]
  },
  "t_customer_va": {
    "table": "t_customer_va",
    "route": "t-customer-va",
    "name": "CustomerVa",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "vaNumber",
        "column": "va_number",
        "type": "string",
        "maxLength": 30
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerId",
      "vaNumber",
      "isDelete"
    ],
    "searchFields": [
      "va_number"
    ]
  },
  "t_customer_va_history": {
    "table": "t_customer_va_history",
    "route": "t-customer-va-history",
    "name": "CustomerVaHistory",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerVaId",
        "column": "customer_va_id",
        "type": "integer"
      },
      {
        "field": "amount",
        "column": "amount",
        "type": "decimal"
      },
      {
        "field": "expiredOn",
        "column": "expired_on",
        "type": "datetime"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerVaId",
      "amount",
      "expiredOn",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_customer_wallet": {
    "table": "t_customer_wallet",
    "route": "t-customer-wallet",
    "name": "CustomerWallet",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "pin",
        "column": "pin",
        "type": "string",
        "maxLength": 6
      },
      {
        "field": "balance",
        "column": "balance",
        "type": "decimal"
      },
      {
        "field": "barcode",
        "column": "barcode",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "points",
        "column": "points",
        "type": "decimal"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerId",
      "pin",
      "balance",
      "barcode",
      "points",
      "isDelete"
    ],
    "searchFields": [
      "barcode"
    ]
  },
  "t_customer_wallet_top_up": {
    "table": "t_customer_wallet_top_up",
    "route": "t-customer-wallet-top-up",
    "name": "CustomerWalletTopUp",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerWalletId",
        "column": "customer_wallet_id",
        "type": "integer"
      },
      {
        "field": "amount",
        "column": "amount",
        "type": "decimal"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerWalletId",
      "amount",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_customer_wallet_withdraw": {
    "table": "t_customer_wallet_withdraw",
    "route": "t-customer-wallet-withdraw",
    "name": "CustomerWalletWithdraw",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "walletDefaultNominalId",
        "column": "wallet_default_nominal_id",
        "type": "integer"
      },
      {
        "field": "amount",
        "column": "amount",
        "type": "integer"
      },
      {
        "field": "bankName",
        "column": "bank_name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "accountNumber",
        "column": "account_number",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "accountName",
        "column": "account_name",
        "type": "string",
        "maxLength": 255
      },
      {
        "field": "otp",
        "column": "otp",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerId",
      "walletDefaultNominalId",
      "amount",
      "bankName",
      "accountNumber",
      "accountName",
      "otp",
      "isDelete"
    ],
    "searchFields": [
      "bank_name",
      "account_number",
      "account_name"
    ]
  },
  "t_doctor_office": {
    "table": "t_doctor_office",
    "route": "t-doctor-office",
    "name": "DoctorOffice",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "doctorId",
        "column": "doctor_id",
        "type": "integer"
      },
      {
        "field": "medicalFacilityId",
        "column": "medical_facility_id",
        "type": "integer"
      },
      {
        "field": "specialization",
        "column": "specialization",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "doctorId",
      "medicalFacilityId",
      "specialization",
      "isDelete"
    ],
    "searchFields": [
      "specialization"
    ]
  },
  "t_doctor_office_schedule": {
    "table": "t_doctor_office_schedule",
    "route": "t-doctor-office-schedule",
    "name": "DoctorOfficeSchedule",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "doctorId",
        "column": "doctor_id",
        "type": "integer"
      },
      {
        "field": "medicalFacilityScheduleId",
        "column": "medical_facility_schedule_id",
        "type": "integer"
      },
      {
        "field": "slot",
        "column": "slot",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "doctorId",
      "medicalFacilityScheduleId",
      "slot",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_doctor_office_treatment": {
    "table": "t_doctor_office_treatment",
    "route": "t-doctor-office-treatment",
    "name": "DoctorOfficeTreatment",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "doctorTreatmentId",
        "column": "doctor_treatment_id",
        "type": "integer"
      },
      {
        "field": "doctorOfficeId",
        "column": "doctor_office_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "doctorTreatmentId",
      "doctorOfficeId",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_doctor_office_treatment_price": {
    "table": "t_doctor_office_treatment_price",
    "route": "t-doctor-office-treatment-price",
    "name": "DoctorOfficeTreatmentPrice",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "doctorOfficeTreatmentId",
        "column": "doctor_office_treatment_id",
        "type": "integer"
      },
      {
        "field": "price",
        "column": "price",
        "type": "decimal"
      },
      {
        "field": "priceStartFrom",
        "column": "price_start_from",
        "type": "decimal"
      },
      {
        "field": "priceUntilFrom",
        "column": "price_until_from",
        "type": "decimal"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "doctorOfficeTreatmentId",
      "price",
      "priceStartFrom",
      "priceUntilFrom",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_doctor_treatment": {
    "table": "t_doctor_treatment",
    "route": "t-doctor-treatment",
    "name": "DoctorTreatment",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "doctorId",
        "column": "doctor_id",
        "type": "integer"
      },
      {
        "field": "name",
        "column": "name",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "doctorId",
      "name",
      "isDelete"
    ],
    "searchFields": [
      "name"
    ]
  },
  "t_medical_item_purchase": {
    "table": "t_medical_item_purchase",
    "route": "t-medical-item-purchase",
    "name": "MedicalItemPurchase",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "customerId",
        "column": "customer_id",
        "type": "integer"
      },
      {
        "field": "paymentMethodId",
        "column": "payment_method_id",
        "type": "integer"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "customerId",
      "paymentMethodId",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_medical_item_purchase_detail": {
    "table": "t_medical_item_purchase_detail",
    "route": "t-medical-item-purchase-detail",
    "name": "MedicalItemPurchaseDetail",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "medicalItemPurchaseId",
        "column": "medical_item_purchase_id",
        "type": "integer"
      },
      {
        "field": "medicalItemId",
        "column": "medical_item_id",
        "type": "integer"
      },
      {
        "field": "qty",
        "column": "qty",
        "type": "integer"
      },
      {
        "field": "medicalFacilityId",
        "column": "medical_facility_id",
        "type": "integer"
      },
      {
        "field": "courirId",
        "column": "courir_id",
        "type": "integer"
      },
      {
        "field": "subTotal",
        "column": "sub_total",
        "type": "decimal"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "medicalItemPurchaseId",
      "medicalItemId",
      "qty",
      "medicalFacilityId",
      "courirId",
      "subTotal",
      "isDelete"
    ],
    "searchFields": []
  },
  "t_reset_password": {
    "table": "t_reset_password",
    "route": "t-reset-password",
    "name": "ResetPassword",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "oldPassword",
        "column": "old_password",
        "type": "string",
        "maxLength": 255
      },
      {
        "field": "newPassword",
        "column": "new_password",
        "type": "string",
        "maxLength": 255
      },
      {
        "field": "resetFor",
        "column": "reset_for",
        "type": "string",
        "maxLength": 20
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "oldPassword",
      "newPassword",
      "resetFor",
      "isDelete"
    ],
    "searchFields": [
      "reset_for"
    ]
  },
  "t_token": {
    "table": "t_token",
    "route": "t-token",
    "name": "Token",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "email",
        "column": "email",
        "type": "string",
        "maxLength": 100
      },
      {
        "field": "userId",
        "column": "user_id",
        "type": "integer"
      },
      {
        "field": "token",
        "column": "token",
        "type": "string",
        "maxLength": 50
      },
      {
        "field": "expiredOn",
        "column": "expired_on",
        "type": "datetime"
      },
      {
        "field": "isExpired",
        "column": "is_expired",
        "type": "boolean"
      },
      {
        "field": "usedFor",
        "column": "used_for",
        "type": "string",
        "maxLength": 20
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "email",
      "userId",
      "token",
      "expiredOn",
      "isExpired",
      "usedFor",
      "isDelete"
    ],
    "searchFields": [
      "email",
      "used_for"
    ]
  },
  "t_treatment_discount": {
    "table": "t_treatment_discount",
    "route": "t-treatment-discount",
    "name": "TreatmentDiscount",
    "fields": [
      {
        "field": "id",
        "column": "id",
        "type": "integer"
      },
      {
        "field": "doctorOfficeTreatmentPriceId",
        "column": "doctor_office_treatment_price_id",
        "type": "integer"
      },
      {
        "field": "value",
        "column": "value",
        "type": "decimal"
      },
      {
        "field": "createdBy",
        "column": "created_by",
        "type": "integer"
      },
      {
        "field": "createdOn",
        "column": "created_on",
        "type": "datetime"
      },
      {
        "field": "modifiedBy",
        "column": "modified_by",
        "type": "integer"
      },
      {
        "field": "modifiedOn",
        "column": "modified_on",
        "type": "datetime"
      },
      {
        "field": "deletedBy",
        "column": "deleted_by",
        "type": "integer"
      },
      {
        "field": "deletedOn",
        "column": "deleted_on",
        "type": "datetime"
      },
      {
        "field": "isDelete",
        "column": "is_delete",
        "type": "boolean"
      }
    ],
    "responseFields": [
      "id",
      "doctorOfficeTreatmentPriceId",
      "value",
      "isDelete"
    ],
    "searchFields": []
  }
};
