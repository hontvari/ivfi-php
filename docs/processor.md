<h1 align="center">Processor</h1>

<br/>

Use `processor.item` to modify listing data before sorting and rendering. The callback receives `$data` and the `$indexer` instance. Return `$data` with its structure and other keys preserved.

`$data['files']` and `$data['directories']` contain item arrays:

| Key | File | Directory |
|---|---|---|
| `0` | Absolute path | Absolute path |
| `1` | Displayed filename | Directory name |
| `name` | Lowercase sorting name, when sorting by name | Same |
| `type` | `[type, extension]`, e.g. `['image', 'jpg']` | `'directory'` |
| `size` | `[bytes, readable size]` | Bytes, or `0` when directory sizes are disabled |
| `modified` | `[timestamp, date HTML]` | Same |
| `url` | File URL | Directory URL |

The preview and gallery use `type[0]` to select the player even when the displayed name or URL changes.
Use the name for display and the URL as-is for links. The indexer encodes scanned path segments before calling
the processor. For directories, supply only the encoded path, e.g. `/albums/Summer%202026`. The indexer adds
the trailing slash. File links keep their trailing slashes, query strings and fragments under the public prefix.

For example, hide displayed file sizes:

```php
<?php
return [
    'processor' => [
        'item' => function($data) {
            foreach ($data['files'] as $index => $file) {
                $data['files'][$index]['size'][1] = '-';
            }
            return $data;
        }
    ]
];
```
