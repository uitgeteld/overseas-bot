import { ColorResolvable, EmbedBuilder } from 'discord.js';

interface EmbedDefaults {
  color: ColorResolvable;
  footer: string | null;
}

const DEFAULTS: EmbedDefaults = {
  color: '#C9C2B2',
  footer: null,
};

export class Embed extends EmbedBuilder {
  constructor(title?: string, description?: string) {
    super();
    this.setColor(DEFAULTS.color);
    if (DEFAULTS.footer) this.footer(DEFAULTS.footer);
    if (title) this.title(title);
    if (description) this.description(description);
  }

  color(color: ColorResolvable): this {
    return this.setColor(color);
  }

  title(text: string): this {
    return this.setTitle(text);
  }

  description(text: string): this {
    return this.setDescription(text);
  }

  url(url: string): this {
    return this.setURL(url);
  }

  image(url: string): this {
    return this.setImage(url);
  }

  thumbnail(url: string): this {
    return this.setThumbnail(url);
  }

  timestamp(date?: Date | number): this {
    return this.setTimestamp(date);
  }

  field(name: string, value: string | number | boolean, inline = false): this {
    return this.addFields({ name, value: String(value), inline });
  }

  footer(text: string, iconURL?: string): this {
    return this.setFooter({ text, iconURL });
  }

  author(name: string, iconURL?: string, url?: string): this {
    return this.setAuthor({ name, iconURL, url });
  }

  // Presets
  static simple(title: string, description: string): Embed {
    return new Embed(title, description).color(DEFAULTS.color);
  }

  static success(description: string): Embed {
    return new Embed('✅ Success', description).color('#57F287');
  }

  static error(description: string): Embed {
    return new Embed('❌ Error', description).color('#ED4245');
  }

  static warning(description: string): Embed {
    return new Embed('⚠️ Warning', description).color('#FEE75C');
  }
}