import os


def merge_txt2txt(in_file_list, out_file_name):
    out_file = open(out_file_name, 'w', encoding='utf-8')
    # 需要写入的文件
    for fname in in_file_list:
        # 对于每一个要合并的文件
        in_file = open(fname, 'r', encoding='utf-8')
        content = in_file.readlines()
        in_file.close()

        # 往txt文档中添加内容
        out_file.writelines(content)
    out_file.close()


fname_list = []


def get_filelist(base_dir='.', target_ext=''):


    for fname in os.listdir(base_dir):
        # os.listdir——列出base_dir下的所有文件
        path = os.path.join(base_dir, fname)
        # 把base_dir的路径和fname的路径连起来
        if os.path.isfile(path):
            # 如果path对应的内容是一个文件的话
            fname_main, fname_ext = os.path.splitext(fname)
            # os.path.splitext——把文件名和后缀切分开
            if fname_ext == target_ext or target_ext == '':
                # 如果是我们需要的后缀名的话，放到需要返回的列表里面去
                fname_list.append(path)
        if os.path.isdir(path):
            # 如果path是个文件夹
            get_filelist(path, target_ext)


get_filelist('../assets/', '.js')

merge_txt2txt(fname_list, 'result.txt')