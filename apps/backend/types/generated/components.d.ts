import type { Schema, Struct } from '@strapi/strapi';

export interface SectionTextImage extends Struct.ComponentSchema {
  collectionName: 'components_section_text_images';
  info: {
    displayName: 'Text Image';
    icon: 'picture';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files'>;
    image_position: Schema.Attribute.Enumeration<['right', 'left']> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionTextOnly extends Struct.ComponentSchema {
  collectionName: 'components_section_text_onlies';
  info: {
    displayName: 'Text Only';
    icon: 'pencil';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'section.text-image': SectionTextImage;
      'section.text-only': SectionTextOnly;
    }
  }
}
