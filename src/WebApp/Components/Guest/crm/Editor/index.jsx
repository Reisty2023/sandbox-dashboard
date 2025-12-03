import { Lock, LockOpen, TextFields, CloudUpload } from '@mui/icons-material';
import { Box, Button, Stack, Typography, CircularProgress, Backdrop } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  LinkBubbleMenu,
  MenuButton,
  RichTextEditor,
  RichTextReadOnly,
  TableBubbleMenu,
  insertImages,
} from 'mui-tiptap';
import EditorMenuControls from './EditorMenuControls';
import useExtensions from './useExtensions';
import { getImageUrl } from '../../../../../service/api';



function fileListToImageFiles(fileList) {
  return Array.from(fileList).filter((file) => {
    const mimeType = (file.type || '').toLowerCase();
    return mimeType.startsWith('image/');
  });
}

export default function Editor({ newContent, onChange }) {
  const extensions = useExtensions({
    placeholder: 'Add your own content here...',
  });
  const rteRef = useRef(null);
  const [isEditable, setIsEditable] = useState(true);
  const [showMenuBar, setShowMenuBar] = useState(true);
  const [submittedContent, setSubmittedContent] = useState('');
  const [uploadProgress, setUploadProgress] = useState({ isUploading: false, completed: 0, total: 0 });

const handleNewImageFiles = useCallback(async (files, insertPosition) => {
    if (!rteRef.current?.editor) return;

    // Start upload progress
    setUploadProgress({ isUploading: true, completed: 0, total: files.length });

    const uploadImagePromises = files.map(async (file, index) => {
      try {
        const imageUrl = await getImageUrl(file);  // Uploading image and getting URL
        
        // Update progress
        setUploadProgress(prev => ({
          ...prev,
          completed: prev.completed + 1
        }));
        
        return { src: imageUrl?.data?.result, alt: file.name };
      } catch (error) {
        console.error('Image upload failed:', error);
        
        // Update progress even on failure
        setUploadProgress(prev => ({
          ...prev,
          completed: prev.completed + 1
        }));
        
        return { src: URL.createObjectURL(file), alt: file.name };
      }
    });

    const attributesForImageFiles = await Promise.all(uploadImagePromises);

    // End upload progress
    setUploadProgress({ isUploading: false, completed: 0, total: 0 });

    insertImages({
      images: attributesForImageFiles,
      editor: rteRef.current.editor,
      position: insertPosition,
    });
  }, []);

  const handleDrop = useCallback(
    (view, event) => {
      if (!(event instanceof DragEvent) || !event.dataTransfer) return false;

      const imageFiles = fileListToImageFiles(event.dataTransfer.files);
      if (imageFiles.length > 0) {
        const insertPosition = view.posAtCoords({
          left: event.clientX,
          top: event.clientY,
        })?.pos;

        handleNewImageFiles(imageFiles, insertPosition);
        event.preventDefault();
        return true;
      }

      return false;
    },
    [handleNewImageFiles],
  );

  const handlePaste = useCallback(
    (_view, event) => {
      if (!event.clipboardData) return false;

      const pastedImageFiles = fileListToImageFiles(event.clipboardData.files);
      if (pastedImageFiles.length > 0) {
        handleNewImageFiles(pastedImageFiles);
        return true;
      }

      return false;
    },
    [handleNewImageFiles],
  );

  useEffect(() => {
    if (
      rteRef.current?.editor &&
      newContent !== rteRef.current.editor.getHTML()
    ) {
      rteRef.current.editor.commands.setContent(newContent);
    }
  }, [newContent]);

  console.log(submittedContent);

  return (
    <>
      <RichTextEditor
        ref={rteRef}
        extensions={extensions}
        content={newContent}
        editable={isEditable}
        
        onUpdate={({ editor }) => {
          onChange?.(editor.getHTML());
        }}
        editorProps={{
          handleDrop: handleDrop,
          handlePaste: handlePaste,
        }}
        renderControls={() => <EditorMenuControls uploadProgress={uploadProgress} setUploadProgress={setUploadProgress} />}
        RichTextFieldProps={{
          variant: 'outlined',
          
          color:'#fff',
          MenuBarProps: {
            hide: !showMenuBar,
          },
          footer: (
            <Stack
              direction="row"
              spacing={2}
              sx={{
                borderTopStyle: 'solid',
                borderTopWidth: 1,
                borderTopColor: (theme) => theme.palette.divider,
                py: 1,
                px: 1.5,
              }}
            >
              <MenuButton
                value="formatting"
                tooltipLabel={
                  showMenuBar ? 'Hide formatting' : 'Show formatting'
                }
                size="small"
                onClick={() => setShowMenuBar((s) => !s)}
                selected={showMenuBar}
                IconComponent={TextFields}
              />

              {/* <MenuButton
                value="formatting"
                tooltipLabel={
                  isEditable ? "Prevent edits (use read-only mode)" : "Allow edits"
                }
                size="small"
                onClick={() => setIsEditable((s) => !s)}
                selected={!isEditable}
                IconComponent={isEditable ? Lock : LockOpen}
              /> */}

              {/* <Button
                variant="contained"
                size="small"
                onClick={() => {
                  setSubmittedContent(rteRef.current?.editor?.getHTML() ?? '');
                }}
              >
                Save
              </Button> */}
            </Stack>
          ),
        }}
        sx={{
          '& .ProseMirror': {
            '& h1, & h2, & h3, & h4, & h5, & h6': {
              scrollMarginTop: showMenuBar ? 50 : 0,
            },
          },
        }}
      >
        {() => (
          <>
            <LinkBubbleMenu />
            <TableBubbleMenu />
          </>
        )}
      </RichTextEditor>
      
      {/* Upload Progress Overlay */}
      {uploadProgress.isUploading && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            padding: 2,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            zIndex: 9999,
            minWidth: 200,
            backdropFilter: 'blur(10px)',
          }}
        >
          <CircularProgress 
            size={24} 
            value={(uploadProgress.completed / uploadProgress.total) * 100}
          />
          <CloudUpload sx={{ fontSize: 20 }} />
          <Box align="right">
            <Typography  sx={{ fontWeight: 'bold', fontSize:'14px' }}>
              Uploading Images...
            </Typography>
            <Typography variant="caption" sx={{textAlign:'right', fontSize:'12px'}}>
              {uploadProgress.completed} of {uploadProgress.total} completed
            </Typography>
          </Box>
        </Box>
      )}
    </>
  );
}
