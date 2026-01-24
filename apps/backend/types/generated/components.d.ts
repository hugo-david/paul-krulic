import type { Schema, Struct } from '@strapi/strapi';

export interface SectionPinnedSection extends Struct.ComponentSchema {
  collectionName: 'components_section_pinned_sections';
  info: {
    displayName: 'Pinned Section';
    icon: 'pin';
  };
  attributes: {
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    exhibition_url: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files'>;
  };
}

export interface SectionPinnedTextImage extends Struct.ComponentSchema {
  collectionName: 'components_section_pinned_text_images';
  info: {
    displayName: 'Pinned Text Image';
    icon: 'pin';
  };
  attributes: {
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface SectionTextBiography extends Struct.ComponentSchema {
  collectionName: 'components_section_text_biographies';
  info: {
    displayName: 'Text Biography';
    icon: 'user';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.DefaultTo<'Biographie'>;
  };
}

export interface SectionTextImage extends Struct.ComponentSchema {
  collectionName: 'components_section_text_images';
  info: {
    displayName: 'Text Image';
    icon: 'picture';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files'> &
      Schema.Attribute.Required;
    image_position: Schema.Attribute.Enumeration<['right', 'left']> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String;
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
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'section.pinned-section': SectionPinnedSection;
      'section.pinned-text-image': SectionPinnedTextImage;
      'section.text-biography': SectionTextBiography;
      'section.text-image': SectionTextImage;
      'section.text-only': SectionTextOnly;
    }
  }
}
